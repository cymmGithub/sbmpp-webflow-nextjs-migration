export interface TenderAttachment {
  title: string;
  previewImage: string;
  downloadUrl: string;
}

export interface Tender {
  id: string;
  title: string;
  description: string[];
  cpvCodes: string;
  deadline: string;
  attachments: TenderAttachment[];
}

/* Live shows no open tenders (the photovoltaics tender is hidden there) */
export const tenders: Tender[] = [];
