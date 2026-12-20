/*
* File: star-service.ts
* Author: Tóth Gergely
* Copyright: 2026, Tóth Gergely
* Group: Szoft II/N
* Date: 2026-12-20
* Github: https://github.com/togethHUN/
* Licenc: MIT
*/





import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';



export interface Star {
    id?: number
    name: string
    magnitude: number
    distance: number
    spectrum: string
}

@Injectable({
    providedIn: 'root'
})

export class StarService {
    private readonly http = inject(HttpClient)
    private readonly host = 'http://localhost:8000/api/stars'


    getStars(): Observable<any> {
        return this.http.get<any>(this.host)
    }

    addStar(star: Star): Observable<any> {
        return this.http.post<any>(this.host, star)
    }








}
