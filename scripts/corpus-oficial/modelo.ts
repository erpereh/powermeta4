export type Formato =
  | "pdf"
  | "xml"
  | "xsd"
  | "html"
  | "xls"
  | "xlsx"
  | "xlsm"
  | "zip"
  | "epub"
  | "docx"
  | "ods"
  | "txt"
  | "csv";

export type Vigencia =
  | "vigente"
  | "derogada"
  | "anulada"
  | "agotada"
  | "pendiente"
  | "histórica"
  | "por verificar"
  | "no aplica";

export type Documento = {
  clave: string;
  titulo: string;
  organismo: string;
  categoria: string;
  subcategoria: string;
  tipo: string;
  carpeta: string;
  identificador?: string;
  edicion?: string;
  ambito?: string;
  publicacion?: string;
  actualizacion?: string;
  entradaEnVigor?: string;
  vigencia?: Vigencia;
  vigenciaComprobada?: string;
  nota?: string;
  condiciones?: string;
};

export type Candidato = {
  documento: Documento;
  url: string;
  origen: string;
  formato: Formato;
  representacion: string;
  alternativas?: string[];
  edicionAlternativa?: { url: string; formato: Formato; representacion: string };
  actualizarMetadatos?: true;
  formulario?: "guia-laboral-mites";
};

export type Archivo = {
  formato: Formato;
  formatoSolicitado?: Formato;
  representacion: string;
  url: string;
  urlFinal: string;
  origen: string;
  ruta: string;
  origenes?: string[];
  sha256: string;
  bytes: number;
  descarga: string;
  duplicado: boolean;
};

export type Revision = {
  fuente: string;
  url: string;
  final?: string;
  estado: "revisada" | "incidencia" | "manual";
  detalle?: string;
  enlaces?: number;
  fecha: string;
};

export type Familia = {
  fuente: string;
  url: string;
  organismo: string;
  categoria: string;
  subcategoria: string;
  tipo: string;
  navegar?: RegExp;
  documentos?: RegExp;
  excluir?: RegExp;
  profundidad?: number;
  html?: boolean;
  condiciones?: string;
};
