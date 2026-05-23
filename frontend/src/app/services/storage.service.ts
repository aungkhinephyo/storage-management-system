import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * @class StorageService
 * @description Coordinates REST data exchanges for both inventory items and tracking categories.
 */
@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private baseApi = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // --- Categories CRUD Methods ---
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseApi}/categories`);
  }

  createCategory(name: string): Observable<any> {
    return this.http.post(`${this.baseApi}/categories`, { category_name: name });
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.baseApi}/categories/${id}`);
  }

  // --- Items CRUD Methods ---
  getItems(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseApi}/items`);
  }

  createItem(itemData: any): Observable<any> {
    return this.http.post(`${this.baseApi}/items`, itemData);
  }

  updateItem(id: number, itemData: any): Observable<any> {
    return this.http.patch(`${this.baseApi}/items/${id}`, itemData);
  }

  deleteItem(id: number): Observable<any> {
    return this.http.delete(`${this.baseApi}/items/${id}`);
  }
}
