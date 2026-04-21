import { BaseService } from "./baseService";
import type { ApiResponse } from "./config";

export class SiteService extends BaseService {
  private basePath = '/api/site';

  async getSite(params?: any): Promise<ApiResponse> {
    return this.get(this.basePath, params);
  }

  async getServices (params?: any){
    return this.get(`${this.basePath}/products`,params);
  }

  async submitContact (params?: any){
    return this.post(`${this.basePath}/contacts/submit`,params);
  }

}

export const siteService = new SiteService; 