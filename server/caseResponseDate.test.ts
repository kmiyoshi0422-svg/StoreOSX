import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { jstCalendarDay } from "../shared/emergencySurveyDate";
import { matchesCaseDateFilter, type CaseDateFilter } from "../shared/caseDateFilter";

type User = NonNullable<TrpcContext["user"]>;
function caller(role: User["role"], area?: string[]) {
  const now = new Date();
  return appRouter.createCaller({
    user: { id: role === "owner" ? 1 : 993827, openId: `case-response-${role}`,
      name: role, email: `${role}@example.test`, loginMethod: "manus", role,
      areaAccessMode: area ? "selected" : "all", allowedPrefectures: area ? JSON.stringify(area) : null,
      createdAt: now, updatedAt: now, lastSignedIn: now },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  });
}
const owner = caller("owner"), staff = caller("user", ["山口県"]), outside = caller("user", ["東京都"]);
const partner = caller("partner"), customer = caller("customer");

const unchangedFields = [
  "status", "progressStage", "surveyDate", "firstResponseDate", "constructionDate",
  "completedAt", "completionDeadline", "assigneeId", "partnerId",
] as const;
const summaryUnchangedFields = [
  "status", "progressStage", "surveyDate", "firstResponseDate", "constructionDate",
  "assigneeId", "partnerId",
] as const;

describe("案件カードの初回対応実績と対応予定", () => {
  let urgentId = 0, ordinaryId = 0, leakId = 0;
  beforeAll(async () => {
    const suffix = Date.now().toString();
    urgentId = (await owner.cases.create({ requestNumber: `TEST-RESPONSE-S-${suffix}`, storeName: "初動日テスト緊急店", prefecture: "山口県", urgency: "S", requestContent: "漏水" })).id;
    ordinaryId = (await owner.cases.create({ requestNumber: `TEST-RESPONSE-A-${suffix}`, storeName: "予定日テスト通常店", prefecture: "山口県", urgency: "A", requestContent: "建具修理" })).id;
    leakId = (await owner.cases.create({ requestNumber: `TEST-RESPONSE-LEAK-${suffix}`, storeName: "初動日テスト漏電店", prefecture: "山口県", urgency: "B", requestContent: "漏電調査" })).id;
  }, 30000);
  afterAll(async () => {
    for (const id of [urgentId, ordinaryId, leakId]) if (id) await owner.cases.delete({ id });
  }, 30000);

  it("緊急S/漏電の初回対応実績を根拠付きで記録・訂正・解除し現調日・完了日・ステータスを変えない", async () => {
    const before = await owner.cases.get({ id: urgentId });
    expect((await staff.cases.setResponseDate({ id: urgentId, kind: "first_response", date: "2026-09-10", note: "担当者の電話連絡記録を確認" })).changed).toBe(true);
    const after = await owner.cases.get({ id: urgentId });
    expect(jstCalendarDay(after?.firstResponseDate)).toBe("2026-09-10");
    expect(after?.surveyDate).toEqual(before?.surveyDate);
    expect(after?.constructionDate).toEqual(before?.constructionDate);
    expect(after?.completedAt).toEqual(before?.completedAt);
    expect(after?.status).toBe(before?.status);
    expect(after?.responsePlannedDate).toBeNull();
    expect((await owner.cases.setResponseDate({ id: urgentId, kind: "first_response", date: "2026-09-10", note: "重複登録しない確認記録" })).changed).toBe(false);
    await owner.cases.setResponseDate({ id: urgentId, kind: "first_response", date: "2026-09-11", note: "記録と照らして日付を訂正" });
    await owner.cases.setResponseDate({ id: urgentId, kind: "first_response", date: null, note: "誤記録と分かり日付を解除" });
    const history = await owner.cases.responseDateHistory({ id: urgentId });
    expect(history).toHaveLength(3);
    expect(history[0]).toMatchObject({ kind: "first_response", recordedBy: 1, note: "誤記録と分かり日付を解除" });
    expect(jstCalendarDay(history[1].beforeDate)).toBe("2026-09-10");
    expect(jstCalendarDay(history[1].afterDate)).toBe("2026-09-11");
    expect((await owner.cases.get({ id: urgentId }))?.firstResponseDate).toBeNull();
    await owner.cases.setResponseDate({ id: leakId, kind: "first_response", date: "2026-09-10", note: "漏電初動の電話履歴を確認" });
    expect(jstCalendarDay((await owner.cases.get({ id: leakId }))?.firstResponseDate)).toBe("2026-09-10");
  }, 30000);

  it("通常案件の予定日を設定・変更・解除し、一覧と日付フィルターを同期させ他の項目を変えない", async () => {
    const before = await owner.cases.get({ id: ordinaryId });
    expect(before).not.toBeNull();
    expect(before?.responsePlannedDate).toBeNull();
    expect(await owner.cases.responseDateHistory({ id: ordinaryId })).toHaveLength(0);
    const filter: CaseDateFilter = { field: "responsePlannedDate", mode: "all", from: "", to: "" };

    // 毎段階で詳細と一覧を読み直す。fixture以外の案件や名簿は更新しない。
    const assertPlannedState = async (date: string | null) => {
      const detail = await staff.cases.get({ id: ordinaryId });
      const summary = (await staff.cases.listSummary()).find(c => c.id === ordinaryId);
      expect(detail).not.toBeNull();
      expect(summary).toBeDefined();
      expect(jstCalendarDay(detail?.responsePlannedDate)).toBe(date);
      expect(summary?.responsePlannedDate).toEqual(detail?.responsePlannedDate);
      if (date === null) {
        expect(detail?.responsePlannedDate).toBeNull();
        expect(summary?.responsePlannedDate).toBeNull();
      }
      for (const field of unchangedFields) {
        expect(detail).toHaveProperty(field);
        expect(detail?.[field], `${field}は予定日の変更で更新しない`).toEqual(before?.[field]);
      }
      // completedAt/completionDeadlineはlistSummaryの既存投影に含まれない。
      for (const field of summaryUnchangedFields) {
        expect(summary).toHaveProperty(field);
        expect(summary?.[field], `一覧の${field}も変更しない`).toEqual(before?.[field]);
      }
      expect(detail?.firstResponseDate).toBeNull();
      expect(detail?.surveyDate).toBeNull();
      expect(matchesCaseDateFilter(summary!, filter)).toBe(true);
      expect(matchesCaseDateFilter(summary!, { ...filter, mode: "set" })).toBe(date !== null);
      expect(matchesCaseDateFilter(summary!, { ...filter, mode: "unset" })).toBe(date === null);
      expect(matchesCaseDateFilter(summary!, { ...filter, from: "2027-01-31", to: "2027-01-31" })).toBe(date === "2027-01-31");
      expect(matchesCaseDateFilter(summary!, { ...filter, field: "firstResponseDate", mode: "set" })).toBe(false);
      if (date !== null) {
        // 両端を含むJST暦日範囲で予定日だけを比較する。
        expect(matchesCaseDateFilter(summary!, { ...filter, mode: "set", from: date, to: date })).toBe(true);
        expect(matchesCaseDateFilter(summary!, { ...filter, to: "2027-01-30" })).toBe(false);
      }
    };

    await assertPlannedState(null);
    expect((await staff.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: "2027-01-31" })).changed).toBe(true);
    await assertPlannedState("2027-01-31");
    const createdLogs = await owner.cases.responseDateHistory({ id: ordinaryId });
    expect(createdLogs).toHaveLength(1);
    expect(createdLogs[0]).toMatchObject({
      caseId: ordinaryId, kind: "planned_response", beforeDate: null,
      recordedBy: 993827, recordedByName: "user", note: null,
    });
    expect(jstCalendarDay(createdLogs[0].afterDate)).toBe("2027-01-31");
    expect(createdLogs[0].recordedAt).toBeInstanceOf(Date);

    expect((await owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: "2027-01-31", note: "同じ予定日は再記録しない" })).changed).toBe(false);
    await assertPlannedState("2027-01-31");
    expect(await owner.cases.responseDateHistory({ id: ordinaryId })).toEqual(createdLogs);

    expect((await owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: "2027-02-02", note: "  訪問日を再調整  " })).changed).toBe(true);
    await assertPlannedState("2027-02-02");
    const changedLogs = await owner.cases.responseDateHistory({ id: ordinaryId });
    expect(changedLogs).toHaveLength(2);
    expect(changedLogs[0]).toMatchObject({
      caseId: ordinaryId, kind: "planned_response", recordedBy: 1,
      recordedByName: "owner", note: "訪問日を再調整",
    });
    expect(jstCalendarDay(changedLogs[0].beforeDate)).toBe("2027-01-31");
    expect(jstCalendarDay(changedLogs[0].afterDate)).toBe("2027-02-02");
    expect(changedLogs[1]).toEqual(createdLogs[0]);

    expect((await owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: null, note: "日程再調整" })).changed).toBe(true);
    await assertPlannedState(null);
    const clearedLogs = await owner.cases.responseDateHistory({ id: ordinaryId });
    expect(clearedLogs).toHaveLength(3);
    expect(clearedLogs[0]).toMatchObject({
      caseId: ordinaryId, kind: "planned_response", afterDate: null,
      recordedBy: 1, recordedByName: "owner", note: "日程再調整",
    });
    expect(jstCalendarDay(clearedLogs[0].beforeDate)).toBe("2027-02-02");
    expect(clearedLogs.slice(1)).toEqual(changedLogs);
    expect(await staff.cases.responseDateHistory({ id: ordinaryId })).toEqual(clearedLogs);

    expect((await staff.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: null })).changed).toBe(false);
    await assertPlannedState(null);
    expect(await owner.cases.responseDateHistory({ id: ordinaryId })).toEqual(clearedLogs);
  }, 30000);

  it("partner/customer/エリア外社員は通常案件の予定日設定・変更・解除・履歴閲覧を拒否され、案件も監査も変えない", async () => {
    const assertRejected = async () => {
      const before = await owner.cases.get({ id: ordinaryId });
      const logs = await owner.cases.responseDateHistory({ id: ordinaryId });
      for (const who of [partner, customer, outside]) {
        await expect(who.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: "2027-02-04" })).rejects.toMatchObject({ code: "FORBIDDEN" });
        await expect(who.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: null, note: "権限のない解除" })).rejects.toMatchObject({ code: "FORBIDDEN" });
        await expect(who.cases.responseDateHistory({ id: ordinaryId })).rejects.toMatchObject({ code: "FORBIDDEN" });
        expect(await owner.cases.get({ id: ordinaryId })).toEqual(before);
        expect(await owner.cases.responseDateHistory({ id: ordinaryId })).toEqual(logs);
      }
    };
    await assertRejected();
    try {
      await owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: "2027-02-03" });
      expect(jstCalendarDay((await owner.cases.get({ id: ordinaryId }))?.responsePlannedDate)).toBe("2027-02-03");
      await assertRejected();
      await expect(outside.cases.get({ id: ordinaryId })).rejects.toMatchObject({ code: "FORBIDDEN" });
      expect((await outside.cases.listSummary()).some(c => c.id === ordinaryId)).toBe(false);
    } finally {
      await owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: null, note: "権限テスト後の解除" });
    }
  }, 30000);

  it("外部・担当外・区分違い・将来の実績日・一般更新を拒否し外部には日付を返さない", async () => {
    for (const who of [partner, customer, outside]) {
      await expect(who.cases.setResponseDate({ id: urgentId, kind: "first_response", date: "2026-09-10", note: "現地確認の記録がある" })).rejects.toMatchObject({ code: "FORBIDDEN" });
      await expect(who.cases.responseDateHistory({ id: urgentId })).rejects.toMatchObject({ code: "FORBIDDEN" });
    }
    await expect(owner.cases.setResponseDate({ id: urgentId, kind: "planned_response", date: "2027-01-01" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(owner.cases.setResponseDate({ id: leakId, kind: "planned_response", date: "2027-01-01" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(owner.cases.setResponseDate({ id: ordinaryId, kind: "first_response", date: "2026-09-10", note: "誤った種別の入力テスト" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(owner.cases.setResponseDate({ id: urgentId, kind: "first_response", date: "2099-01-01", note: "未来の日付は拒否する" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: "2026-02-30" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(owner.cases.update({ id: urgentId, data: { firstResponseDate: new Date() } })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(owner.cases.update({ id: ordinaryId, data: { responsePlannedDate: new Date() } })).rejects.toMatchObject({ code: "FORBIDDEN" });
    const visible = await partner.cases.get({ id: leakId });
    expect(visible?.firstResponseDate).toBeNull();
    expect(visible?.responsePlannedDate).toBeNull();
    const summary = (await partner.cases.listSummary()).find(c => c.id === leakId);
    expect(summary?.firstResponseDate).toBeNull();
  }, 30000);

  it("保存済みの対応予定日をpartner/customerのgetとlistSummaryには公開しない", async () => {
    try {
      expect((await owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: "2027-02-03", note: "社外非公開の確認用予定" })).changed).toBe(true);
      const internal = await owner.cases.get({ id: ordinaryId });
      const internalSummary = (await owner.cases.listSummary()).find(c => c.id === ordinaryId);
      expect(internal).not.toBeNull();
      expect(internalSummary).toBeDefined();
      expect(jstCalendarDay(internal?.responsePlannedDate)).toBe("2027-02-03");
      expect(jstCalendarDay(internalSummary?.responsePlannedDate)).toBe("2027-02-03");
      expect(jstCalendarDay((await owner.cases.get({ id: leakId }))?.firstResponseDate)).toBe("2026-09-10");
      for (const who of [partner, customer]) {
        const summaries = await who.cases.listSummary();
        for (const id of [ordinaryId, leakId]) {
          const visible = await who.cases.get({ id });
          const summary = summaries.find(c => c.id === id);
          // 案件自体は見えていることも確認し、取得失敗による見かけの非公開を防ぐ。
          expect(visible).not.toBeNull();
          expect(summary).toBeDefined();
          expect(visible?.responsePlannedDate).toBeNull();
          expect(summary?.responsePlannedDate).toBeNull();
          expect(visible?.firstResponseDate).toBeNull();
          expect(summary?.firstResponseDate).toBeNull();
        }
      }
      expect(jstCalendarDay((await owner.cases.get({ id: ordinaryId }))?.responsePlannedDate)).toBe("2027-02-03");
    } finally {
      await owner.cases.setResponseDate({ id: ordinaryId, kind: "planned_response", date: null, note: "社外非公開テスト後の解除" });
    }
  }, 30000);
});
