import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const adminGuard = () => {
  const router = inject(Router);

  const role = localStorage.getItem('role'); 
  if (role !== 'admin') {
    alert("Admin access only");
    router.navigate(['/']);
    return false;
  }

  return true;
};