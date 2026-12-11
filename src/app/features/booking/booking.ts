import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { PricingService } from '../../core/pricing/pricing.service';
import { Observable } from 'rxjs';
import { Price, PriceQuery } from '../../core/pricing/pricing.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-booking',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatSelectModule,
    AsyncPipe
  ],
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking implements OnInit {
  // Intentionally empty: the candidate implements the logic.
  private readonly fb = inject(NonNullableFormBuilder);
  private pricingService = inject(PricingService);
  
  bookingForm: FormGroup = new FormGroup({});

  travelClassFc: FormControl = new FormControl();
  checkedBagsFc: FormControl = new FormControl();
  premiumBagsFc: FormControl = new FormControl();
  loungeAccessFc: FormControl = new FormControl();

  price$!: Observable<Price>;

  ngOnInit() {
    this.travelClassFc = this.fb.control('economy', Validators.required);
    this.checkedBagsFc = this.fb.control(0, [Validators.required, Validators.min(0)]);
    this.premiumBagsFc = this.fb.control(0, [Validators.required, Validators.min(0)]);
    this.loungeAccessFc = this.fb.control(false);

    this.bookingForm = this.fb.group({
      travelClass: this.travelClassFc,
      checkedBags: this.checkedBagsFc,
      premiumBags: this.premiumBagsFc,
      loungeAccess: this.loungeAccessFc,
    });
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      console.log(this.bookingForm.value);

      // transform this.bookingForm.value as PriceQuery and pass it to pricingService.getPrice()
      const priceQuery: PriceQuery = {
        travelClass: this.bookingForm.value.travelClass,
        bags: this.bookingForm.value.checkedBags,
        premiumbags: this.bookingForm.value.premiumBags,
        loungeAccess: this.bookingForm.value.loungeAccess,
      };

      this.price$ = this.pricingService.getPrice(priceQuery);
    }
  }
}