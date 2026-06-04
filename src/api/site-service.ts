import { BaseService } from "./baseService";
import type { ApiResponse } from "./config";

export class SiteService extends BaseService {
  private basePath = '/api/site';
  private mediaGroupsPath = import.meta.env.VITE_SITE_MEDIA_GROUPS_PATH || `${this.basePath}/media-groups`;
  private pricesPath = import.meta.env.VITE_SITE_PRICES_PATH || `${this.basePath}/products`;

  async getSite(params?: Record<string, unknown>): Promise<ApiResponse> {
    return this.get(this.basePath, params);
  }

  async getServices(params?: Record<string, unknown>) {
    return this.get(`${this.basePath}/products`,params);
  }

  async getMediaGroups(params?: Record<string, unknown>) {
    return this.get<unknown>(this.mediaGroupsPath, params);
  }

  async getPrices(params?: Record<string, unknown>) {
    return this.get<unknown>(this.pricesPath, params);
  }

  async submitContact(params?: Record<string, unknown>){
    return this.post(`${this.basePath}/contacts/submit`,params);
  }

}

export const siteService = new SiteService; 