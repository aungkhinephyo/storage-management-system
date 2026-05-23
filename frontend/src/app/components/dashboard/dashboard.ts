import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { AuthService } from '../../services/auth.service';

/**
 * @class DashboardComponent
 * @description The core unified control cockpit displaying full interactive stock and grouping tables.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  items: any[] = [];
  categories: any[] = [];

  // Creation bindings
  newCategoryName = '';
  newItem = { item_name: '', category_id: '', quantity: 0, price: 0.0 };

  constructor(
    private storageService: StorageService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.storageService.getCategories().subscribe((res) => (this.categories = res));
    this.storageService.getItems().subscribe((res) => (this.items = res));
  }

  addCategory(): void {
    if (!this.newCategoryName.trim()) return;
    this.storageService.createCategory(this.newCategoryName).subscribe(() => {
      this.newCategoryName = '';
      this.loadDashboardData();
    });
  }

  deleteCategory(id: number): void {
    if (
      confirm(
        'Are you sure you want to drop this category? (Items pointing here will clear fields)',
      )
    ) {
      this.storageService.deleteCategory(id).subscribe(() => this.loadDashboardData());
    }
  }

  addItem(): void {
    if (!this.newItem.item_name.trim()) return;
    const body = {
      ...this.newItem,
      category_id: this.newItem.category_id ? Number(this.newItem.category_id) : null,
    };
    this.storageService.createItem(body).subscribe(() => {
      this.newItem = { item_name: '', category_id: '', quantity: 0, price: 0.0 };
      this.loadDashboardData();
    });
  }

  deleteItem(id: number): void {
    if (confirm('Permanently drop this item record from stock tracking?')) {
      this.storageService.deleteItem(id).subscribe(() => this.loadDashboardData());
    }
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
