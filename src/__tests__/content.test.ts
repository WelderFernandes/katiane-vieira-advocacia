import { describe, it, expect } from 'vitest';
import { siteContent } from '../data';

describe('Qualidade de Conteúdo e Integridade de Dados Fictícios', () => {
  it('deve conter as informações essenciais da advogada', () => {
    expect(siteContent.lawyer.name).toContain('Katiane Vieira');
    expect(siteContent.lawyer.oab).toBeDefined();
    expect(siteContent.contact.phone).toBeDefined();
    expect(siteContent.contact.whatsapp).toBeDefined();
  });

  it('deve conter áreas de atuação com títulos e descrições detalhadas', () => {
    expect(siteContent.practiceAreas.length).toBeGreaterThanOrEqual(4);
    siteContent.practiceAreas.forEach((area) => {
      expect(area.title).toBeTruthy();
      expect(area.description).toBeTruthy();
      expect(area.highlights.length).toBeGreaterThan(0);
    });
  });

  it('deve conter métricas institucionais consistentes', () => {
    expect(siteContent.metrics.length).toBeGreaterThanOrEqual(3);
    siteContent.metrics.forEach((metric) => {
      expect(metric.value).toBeTruthy();
      expect(metric.label).toBeTruthy();
    });
  });

  it('deve garantir que os links de contato tenham formato seguro e válido', () => {
    expect(siteContent.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(siteContent.contact.whatsapp).toMatch(/^\+?[0-9\s-()]+$/);
  });
});
