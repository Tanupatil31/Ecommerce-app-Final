import { Component, OnInit } from '@angular/core';
import { Admin } from '../../services/admin';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-manage-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manageproducts.html',
  styleUrls: ['./manageproducts.css']
})
export class Manageproducts implements OnInit {

  products: any[] = [];
  errors: any = {};

  editMode = false;
  editId: number | null = null;
  existingImage = '';

  // form
  name = '';
  description = '';
  price: any;
  stock: any;
  subCategoryId: any;
  image: any;

  
  types: any[] = [];
  categories: any[] = [];
  subcategories: any[] = [];

  filteredCategories: any[] = [];
  filteredSubCategories: any[] = [];

  selectedType: number | null = null;
  selectedCategory: number | null = null;

typeName = '';
categoryName = '';
subName = '';

selectedTypeForCategory: number | null = null;
selectedCategoryForSub: number | null = null;

  constructor(private adminService: Admin, private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProducts();
    this.loadHierarchy();
  }

  loadProducts() {
    this.adminService.getProducts().subscribe((res: any) => {
      this.products = Array.isArray(res) ? res : res.products;
      this.cd.detectChanges();
    });
  }

  
  loadHierarchy() {
    this.adminService.getTypes().subscribe((res: any) => this.types = res);
    this.adminService.getCategories().subscribe((res: any) => this.categories = res);
    this.adminService.getSubCategories().subscribe((res: any) => this.subcategories = res);
    this.cd.detectChanges();
  }

  // FILTER CATEGORY BASED ON TYPE
  onTypeChange() {
    this.filteredCategories = this.categories.filter(
      c => c.type.id == this.selectedType
    );

    this.filteredSubCategories = [];
    this.selectedCategory = null;
    this.subCategoryId = null;
    this.cd.detectChanges();
  }

  // FILTER SUBCATEGORY BASED ON CATEGORY
  onCategoryChange() {
    this.filteredSubCategories = this.subcategories.filter(
      s => s.category.id == this.selectedCategory
    );

    this.subCategoryId = null;
    this.cd.detectChanges();
  }

  onFileChange(e: any) {
    this.image = e.target.files[0];
  }

 addProduct() {

  this.errors = {};


  if (!this.name || this.name.trim().length < 3) {
    this.errors.name = "Name must be at least 3 characters";
  }

 
  if (!this.description || this.description.trim().length < 10) {
    this.errors.description = "Description must be at least 10 characters";
  }

  if (!this.price || this.price <= 0) {
    this.errors.price = "Price must be greater than 0";
  }

 
  if (this.stock == null || this.stock < 0) {
    this.errors.stock = "Stock cannot be negative";
  }

 
  if (!this.subCategoryId) {
    this.errors.subCategory = "Select subcategory";
  }

 
  if (!this.image && !this.editMode) {
    this.errors.image = "Image is required";
  }


  if (Object.keys(this.errors).length > 0) return;

  const formData = new FormData();

  formData.append('name', this.name.trim());
  formData.append('description', this.description.trim());
  formData.append('price', this.price);
  formData.append('stock', this.stock);
  formData.append('subCategoryId', this.subCategoryId);

  if (this.image) formData.append('image', this.image);

  this.adminService.addProduct(formData).subscribe(() => {
    alert("Product added");
    this.resetForm();
    this.loadProducts();
  });
}

  delete(id: number) {
    this.adminService.deleteProduct(id).subscribe(() => {
      alert("Deleted");
      this.loadProducts();
    });
  }

  edit(product: any) {
    this.editMode = true;
    this.editId = product.id;

    this.name = product.name;
    this.description = product.description;
    this.price = product.price;
    this.stock = product.stock;

    this.subCategoryId = product.subCategory?.id;
    this.selectedCategory = product.subCategory?.category?.id;
    this.selectedType = product.subCategory?.category?.type?.id;

    this.onTypeChange();
    this.onCategoryChange();

    this.existingImage = product.image;
  }

  updateProduct() {

  this.errors = {};

  if (!this.name || this.name.trim().length < 3) {
    this.errors.name = "Name must be at least 3 characters";
  }

  if (!this.description || this.description.trim().length < 10) {
    this.errors.description = "Description must be at least 10 characters";
  }

  if (!this.price || this.price <= 0) {
    this.errors.price = "Price must be valid";
  }

  if (this.stock == null || this.stock < 0) {
    this.errors.stock = "Stock cannot be negative";
  }

  if (!this.subCategoryId) {
    this.errors.subCategory = "Select subcategory";
  }

  if (Object.keys(this.errors).length > 0) return;

  const formData = new FormData();

  formData.append('name', this.name.trim());
  formData.append('description', this.description.trim());
  formData.append('price', this.price);
  formData.append('stock', this.stock);
  formData.append('subCategoryId', this.subCategoryId);

  if (this.image) formData.append('image', this.image);

  this.adminService.updateProduct(this.editId!, formData)
    .subscribe(() => {
      alert("Product updated");
      this.resetForm();
      this.loadProducts();
    });
}

  resetForm() {
    this.editMode = false;
    this.editId = null;

    this.name = '';
    this.description = '';
    this.price = '';
    this.stock = '';
    this.subCategoryId = '';
    this.image = null;
  }

  //  ADD TYPE
addType() {
  if (!this.typeName) return alert("Enter type name");

  this.adminService.addType(this.typeName).subscribe(() => {
    alert("Type added");
    this.typeName = '';
    this.loadHierarchy();
  });
}

//  ADD CATEGORY
addCategory() {
  if (!this.categoryName || !this.selectedTypeForCategory) {
    return alert("Fill all fields");
  }

  this.adminService.addCategory(this.categoryName, this.selectedTypeForCategory)
    .subscribe(() => {
      alert("Category added");
      this.categoryName = '';
      this.loadHierarchy();
    });
}

//  ADD SUBCATEGORY
addSubCategory() {
  if (!this.subName || !this.selectedCategoryForSub) {
    return alert("Fill all fields");
  }

  this.adminService.addSubCategory(this.subName, this.selectedCategoryForSub)
    .subscribe(() => {
      alert("SubCategory added");
      this.subName = '';
      this.loadHierarchy();
    });
}
}