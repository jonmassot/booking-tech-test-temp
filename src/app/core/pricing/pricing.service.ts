import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import prices from './prices.json';

export type TravelClass = 'economy' | 'premium-economy' | 'business' | 'first';

export interface PriceQuery {
  travelClass: TravelClass;
  /** Number of checked bags. */
  bags: number;
  premiumbags: number;
  loungeAccess: boolean;
}

export interface flightTicket {
  readonly baseFare: number;
  readonly baggageFees: {
    readonly standard: number;
    readonly premium: number;
  };
  readonly loungeFee: number;
}

export interface Price {
  amount: number;
  currency: string;
}

@Injectable({ providedIn: 'root' })
export class PricingService {
  private readonly isHttpEnabled = false;
  private readonly http = inject(HttpClient);

  // The pricing API does not exist yet.
  private readonly url = 'TBD';

  getPrice(query: PriceQuery): Observable<Price> {
    if (this.isHttpEnabled) {
      const params = new HttpParams()
        .set('class', query.travelClass)
        .set('bags', query.bags)
        .set('premiumbags', query.premiumbags)
        .set('lounge', query.loungeAccess);

      return this.http.get<Price>(this.url, { params });
    } else {
      // infer prices json as FlightTicket type
      const travelClass = query.travelClass as keyof typeof prices;
      const baseFare = prices[travelClass].baseFare;
      const loungeFare = query.loungeAccess ? prices[travelClass].loungeFee : 0;
      let bagFare = 0;

      switch (query.travelClass) {
        case 'economy':
          bagFare = query.bags * prices.economy.baggageFees.standard;
          break;


        case 'business':
          bagFare = (query.bags * prices.business.baggageFees.standard) + (query.premiumbags * prices.business.baggageFees.premium);
          break;
          
        case 'first':
          break;
        
        default:
          throw new Error(`Invalid travel class: ${query.travelClass}`);
      }
      const totalPrice = baseFare + bagFare + loungeFare;

      return of({ amount: totalPrice, currency: 'CAD' });
    }


  }
}
