export interface IStrapiResponse <T> {
  data: T[];
  meta: Meta;
}

export interface IPosterFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface IFormats {
  large: Large;
  small: Large;
  medium: Large;
  thumbnail: Large;
}

export interface IUfcPhoto {
  id: number;
  documentId: string;
  name: string;
  alternativeText: null;
  caption: null;
  focalPoint: null;
  width: number;
  height: number;
  formats: Formats;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: null;
  provider: string;
  provider_metadata: null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface IUfc {
  id: number;
  documentId: string;
  ufcTitle: string;
  ufcDiscription: string;
  ufcData: string;
  ufcRating: string;
  ufcCountry: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  ufcPhoto: UfcPhoto;
}

export interface IPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface IMeta {
  pagination: Pagination;
}