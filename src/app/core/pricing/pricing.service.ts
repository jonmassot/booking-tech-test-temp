import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export type TravelClass = 'economy' | 'premium-economy' | 'business' | 'first';

export interface PriceQuery {
  travelClass: TravelClass;
  /** Number of checked bags. */
  bags: number;
  loungeAccess: boolean;
}

export interface Price {
  amount: number;
  currency: string;
}

@Injectable({ providedIn: 'root' })
export class PricingService {
  private readonly http = inject(HttpClient);

  // The pricing API does not exist yet.
  private readonly url = 'TBD';

  getPrice(query: PriceQuery): Observable<Price> {
    const params = new HttpParams()
      .set('class', query.travelClass)
      .set('bags', query.bags)
      .set('lounge', query.loungeAccess);

    return this.http.get<Price>(this.url, { params });
  }
}
