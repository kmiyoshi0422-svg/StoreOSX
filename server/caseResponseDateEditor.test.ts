import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CaseResponseDateEditor } from '../client/src/components/CaseResponseDateEditor';
import { parseSurveyCalendarDay } from '../shared/emergencySurveyDate';

const mocks = vi.hoisted(() => ({
  query: vi.fn(), mutation: vi.fn(), invalidateList: vi.fn(), invalidateSummary: vi.fn(), invalidateGet: vi.fn(), invalidateHistory: vi.fn(),
  pending: false, historyError: false, config: null as any,
}));
vi.mock('@/lib/trpc', () => ({ trpc: {
  useUtils: () => ({ cases: { list: { invalidate: mocks.invalidateList }, listSummary: { invalidate: mocks.invalidateSummary }, get: { invalidate: mocks.invalidateGet }, responseDateHistory: { invalidate: mocks.invalidateHistory } } }),
  cases: {
    responseDateHistory: { useQuery: (...args: unknown[]) => { mocks.query(...args); return { data: [], isLoading: false, isError: mocks.historyError, refetch: vi.fn() }; } },
    setResponseDate: { useMutation: (config: any) => { mocks.config = config; return { isPending: mocks.pending, mutate: mocks.mutation }; } },
  },
} }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const ordinary = { id: 999901, urgency: 'A', requestContent: '建具修理', categoryLarge: null, categoryMedium: null, categorySmall: null, firstResponseDate: null, responsePlannedDate: parseSurveyCalendarDay('2027-01-31') } as const;
function render(props: Partial<React.ComponentProps<typeof CaseResponseDateEditor>> = {}) {
  return renderToStaticMarkup(React.createElement(CaseResponseDateEditor, { item: ordinary, canEdit: true, onUpdated: vi.fn(), variant: 'card', ...props }));
}
beforeEach(() => { vi.clearAllMocks(); vi.stubGlobal('React', React); mocks.pending = false; mocks.historyError = false; });

describe('案件詳細の対応日カード', () => {
  it('通常案件の対応予定日を直接入力でき、登録済み日付と別日付・状態の説明を表示', () => {
    const html = render();
    expect(html).toContain('data-testid="case-response-date-card"');
    expect(html).toContain('対応予定日');
    expect(html).toContain('value="2027-01-31"');
    expect(html).toContain('type="date"');
    expect(html).toContain('日付を解除');
    expect(html).toContain('キャンセル');
    expect(html).toContain('ステータスは変更しません');
    expect(html).toContain('完了期限');
    expect(mocks.query).toHaveBeenCalledWith({ id: ordinary.id }, { enabled: true });
    expect(mocks.mutation).not.toHaveBeenCalled();
  });
  it('緊急Sと明示的漏電は予定を実績に転用せず初回対応日と必須根拠を表示', () => {
    for (const item of [{ ...ordinary, urgency: 'S' }, { ...ordinary, urgency: 'B', requestContent: '漏電調査' }]) {
      const html = render({ item });
      expect(html).toContain('初回対応日（実績）');
      expect(html).toContain('確認根拠（必須・5文字以上）');
      expect(html).not.toContain('value="2027-01-31"');
      expect(html).toContain('max=');
    }
  });
  it('権限なしは編集と履歴取得を無効化', () => {
    const html = render({ canEdit: false });
    expect(html).not.toContain('type="date"');
    expect(html).not.toContain('case-response-date-card');
    expect(mocks.query).toHaveBeenCalledWith({ id: ordinary.id }, { enabled: false });
    expect(mocks.mutation).not.toHaveBeenCalled();
  });
  it('既存一覧は閉じたポップオーバーのままで履歴を先読みしない', () => {
    const html = render({ variant: 'compact' });
    expect(html).toContain('対応予定日を入力・変更');
    expect(html).not.toContain('case-response-date-card');
    expect(html).not.toContain('type="date"');
    expect(mocks.query).toHaveBeenCalledWith({ id: ordinary.id }, { enabled: false });
  });
  it('保存中は日付・補足・解除・取消を無効化して進行表示', () => {
    mocks.pending = true;
    const html = render();
    expect(html).toContain('保存中...');
    expect(html).toContain('aria-busy="true"');
    expect(html.match(/disabled=""/g)?.length).toBeGreaterThanOrEqual(5);
  });
  it('保存成功は一覧・一覧概要・詳細・監査履歴を更新し、一般更新APIを使わない', async () => {
    const onUpdated = vi.fn(); render({ onUpdated });
    await mocks.config.onSuccess({ changed: true });
    expect(mocks.invalidateList).toHaveBeenCalledOnce();
    expect(mocks.invalidateSummary).toHaveBeenCalledOnce();
    expect(mocks.invalidateGet).toHaveBeenCalledWith({ id: ordinary.id });
    expect(mocks.invalidateHistory).toHaveBeenCalledWith({ id: ordinary.id });
    expect(onUpdated).toHaveBeenCalledOnce();
  });
  it('変更なしの保存は案件を再更新せず、履歴取得失敗時は再取得を提供', async () => {
    mocks.historyError = true; const onUpdated = vi.fn();
    expect(render({ onUpdated })).toContain('変更履歴を取得できませんでした');
    await mocks.config.onSuccess({ changed: false });
    expect(mocks.invalidateList).not.toHaveBeenCalled();
    expect(onUpdated).not.toHaveBeenCalled();
  });
});
