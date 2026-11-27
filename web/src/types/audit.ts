export interface KpiSummary {
  orcadoEditalReais: number;
  propostaMenorConcorrenteReais: number;
  propostaInicialCmtReais: number;
  contratadoPrincipalReais: number;
  contratadoPassarelaDispensaReais: number;
  sobrecustoFrenteMenorPropostaReais: number;
  descontoRdcPct: number;
  aporteFederalPrevistoPacReais: number;
  empenhadoMunicipalLiquidoReais: number;
  liquidadoMunicipalLiquidoReais: number;
  pagoMunicipalLiquidoReais: number;
  retencoesMunicipaisReais: number;
  caixaLivreFimMandato2024Reais: number;
  diasAtrasoDesdePrazoOriginal: number;
  prazoOriginalEntrega: string;
  execucaoFisicaEstimadaPct: number;
  totalDocumentosAuditados: number;
  acidentesTrechoObra2024a2026: number;
  mortosTrechoObra2024a2026: number;
  feridosGravesTrechoObra2024a2026: number;
}

export interface MonthlyFinancePoint {
  competencia: string;
  label: string;
  ano: number;
  mes: number;
  empenhadoReais: number;
  liquidadoReais: number;
  pagoReais: number;
  pagoAcumuladoReais: number;
  previstoEventogramaAcumuladoPct: number;
  marcoEvento?: string;
}

export interface TimelineEvent {
  id: string;
  data: string;
  dataISO: string;
  esfera: 'MUNICIPAL' | 'FEDERAL' | 'CONTROLE';
  fase: string;
  titulo: string;
  resumo: string;
  valorDestaque?: string;
  statusTag: 'PONTO DE ATENÇÃO' | 'INDÍCIO P/ VERIFICAÇÃO' | 'DIVERGÊNCIA FORMAL' | 'MARCO CONTRATUAL';
  provaDocId?: string;
  provaTitulo?: string;
}

export interface AuditFinding {
  codigo: string;
  ordem: number;
  eixoNum: number;
  eixoNome: string;
  pergunta: string;
  respostaCurta: string;
  classificacaoJuridica:
    | 'Ponto de Atenção'
    | 'Indício que Merece Verificação'
    | 'Divergência Contábil/Formal'
    | 'Documento Sonegado (LAI)';
  metricaDestaque: string;
  metricaLegenda: string;
  detalhamentoTecnico: string;
  baseLegal: string;
  documentoProvaId?: string;
  fontePrimaria: string;
}

export interface OfficialDocumentRecord {
  id: string;
  instrumento: string;
  categoria: string;
  titulo: string;
  urlPublicaBase: string;
  tamanhoBytes: number;
  sha256: string;
  paginas: number | null;
}

export interface DespesaRow {
  data: string;
  competencia: string;
  movimento: string;
  empenho: string;
  ficha: string;
  fornecedor: string;
  valorReais: number;
  descricao: string;
  tag: string;
}

export interface SiconfiSeriesPoint {
  periodo: string;
  caixaBrutoLivreReais: number;
  caixaLiquidoLivreReais: number;
  caixaLiquidoVinculadoReais: number;
  restosAPagarProcessadosReais: number;
}

export interface PrfYearSummary {
  ano: string;
  acidentesTotal: number;
  acidentesKm0a5: number;
  mortos: number;
  feridosGraves: number;
  feridosLeves: number;
}

export interface LaiRequestTemplate {
  codigo: string;
  rotuloSelect: string;
  linguagem: 'LAI • Fala.BR (Federal)' | 'LAI • e-SIC (Municipal)' | 'SQL • Reprodutível' | 'Python • Verificação API';
  orgaoDestino: string;
  urlCanal: string;
  resumoObjetivo: string;
  conteudoCopiavel: string;
}

export interface PublicQuoteRecord {
  id: string;
  dataDeclaracao: string;
  autorCargo: string;
  orgao: string;
  citacaoResumo: string;
  confrontoFactual: string;
  fontePublica: string;
}

export interface AuditBundle {
  geradoEm: string;
  obra: {
    nome: string;
    localizacao: string;
    municipio: string;
    contratadaRazao: string;
    contratadaFantasia: string;
    contratadaCnpj: string;
    capitalSocialReais: number;
    socioAdministrador: string;
    socioCpfMascarado: string;
  };
  kpis: KpiSummary;
  serieFinanceiraMensal: MonthlyFinancePoint[];
  linhaDoTempo: TimelineEvent[];
  achados: AuditFinding[];
  siconfiSerie: SiconfiSeriesPoint[];
  prfResumoAnual: PrfYearSummary[];
  despesasRecentes: DespesaRow[];
  documentosOficiais: OfficialDocumentRecord[];
  templatesVerificacaoELai: LaiRequestTemplate[];
  memoriaPublicaCitacoes: PublicQuoteRecord[];
}
