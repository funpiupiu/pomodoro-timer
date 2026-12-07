import { describe, it, expect } from 'vitest';
import {
  KNOWLEDGE_PILLARS,
  CORE_FINANCIAL_TOPICS,
  calculateCompoundInterest,
  calculateRuleOf72,
  calculateFireNumber,
} from './financialKnowledge';

describe('Core Financial Knowledge data and calculators', () => {
  it('should provide complete curated topics across all 5 core pillars', () => {
    const pillarIds = KNOWLEDGE_PILLARS.map((p) => p.id);
    expect(pillarIds).toEqual(['all', 'cashflow', 'safety', 'investing', 'metrics', 'psychology']);
    expect(CORE_FINANCIAL_TOPICS.length).toBeGreaterThanOrEqual(12);

    const uniqueIds = new Set();
    CORE_FINANCIAL_TOPICS.forEach((topic) => {
      expect(uniqueIds.has(topic.id)).toBe(false);
      uniqueIds.add(topic.id);
      expect(pillarIds).toContain(topic.pillar);
      expect(topic.title).toBeTruthy();
      expect(topic.formula).toBeTruthy();
      expect(topic.checklist.length).toBeGreaterThanOrEqual(2);
      expect(topic.pitfall).toBeTruthy();
    });
  });

  it('should calculate Rule of 72 doubling years accurately', () => {
    expect(calculateRuleOf72(10)).toBe(7.2);
    expect(calculateRuleOf72(12)).toBe(6);
    expect(calculateRuleOf72(0)).toBeNull();
  });

  it('should calculate compound interest with monthly contributions', () => {
    const result = calculateCompoundInterest({
      principal: 50_000_000,
      monthlyContribution: 3_000_000,
      annualRate: 10,
      years: 10,
    });

    expect(result.totalContributed).toBe(50_000_000 + 3_000_000 * 120);
    expect(result.finalAmount).toBeGreaterThan(result.totalContributed);
    expect(result.totalInterest).toBe(result.finalAmount - result.totalContributed);
    expect(result.yearlyBreakdown).toHaveLength(10);
  });

  it('should calculate FIRE target and 6-month emergency fund accurately', () => {
    const fire = calculateFireNumber(15_000_000, 4);
    expect(fire.annualExpense).toBe(180_000_000);
    expect(fire.multiplier).toBe(25);
    expect(fire.fireTarget).toBe(4_500_000_000);
    expect(fire.emergencyFund6m).toBe(90_000_000);
  });
});
