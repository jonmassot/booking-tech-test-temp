import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PricingService } from './pricing.service';

describe('PricingService', () => {
  it('requests the price with class, bags and lounge as query params', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(PricingService);
    const http = TestBed.inject(HttpTestingController);

    let result: unknown;
    service
      .getPrice({ travelClass: 'business', bags: 2, loungeAccess: true })
      .subscribe((p) => (result = p));

    const req = http.expectOne((r) => r.url === 'TBD');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('class')).toBe('business');
    expect(req.request.params.get('bags')).toBe('2');
    expect(req.request.params.get('lounge')).toBe('true');
    req.flush({ amount: 1200, currency: 'CAD' });

    expect(result).toEqual({ amount: 1200, currency: 'CAD' });
    http.verify();
  });
});
