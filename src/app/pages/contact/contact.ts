import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [NgIf, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  isSubmitting = false;
  formData = {
    name: '',
    age: '',
    email: '',
    password: ''
  };

  onSubmit() {
    this.isSubmitting = true;
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', this.formData);
      alert('Thank you for your message! I will get back to you soon.');
      this.formData = {
        name: '',
        age: '',
        email: '',
        password: ''
      };
      this.isSubmitting = false;
    }, 2000);
  }
}
