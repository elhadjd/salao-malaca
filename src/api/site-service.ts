import { BaseService } from "./baseService";
import type { ApiResponse } from "./config";

export class SiteService extends BaseService {
  private basePath = '/api/site';
  private mediaGroupsPath = `${this.basePath}/media`;
  private pricesPath = `${this.basePath}/price-lists`;

  async getSite(params?: Record<string, unknown>): Promise<ApiResponse> {
    return this.get(this.basePath, params);
  }

  async getServices(params?: Record<string, unknown>) {
    return this.get(`${this.basePath}/products`, params);
  }

  async getMediaGroups(params?: Record<string, unknown>) {
    return this.get<unknown>(this.mediaGroupsPath, { grouped: true, ...params });
  }

  async getPrices(params?: Record<string, unknown>) {
    return this.get<unknown>(this.pricesPath, params);
  }

  async submitContact(params?: Record<string, unknown>){
    return this.post(`${this.basePath}/contacts/submit`,params);
  }

}

export const siteService = new SiteService; 