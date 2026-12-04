# 🥗 NutriTrack

Dla osób dbających o zdrowie i sylwetkę, które chcą precyzyjnie kontrolować dzienny bilans kaloryczny i makroskładniki bez marnowania czasu na skomplikowane interfejsy.

## O projekcie

NutriTrack to intuicyjna aplikacja webowa służąca do kompleksowego prowadzenia dziennika odżywiania. Użytkownik może wyznaczyć swój dzienny cel kaloryczny i cele makroskładników (białka, węglowodany, tłuszcze), przeliczać wartości odżywcze posiłków oraz na bieżąco monitorować, ile kalorii pozostało mu do końca dnia. W odróżnieniu od komercyjnych alternatyw (jak MyFitnessPal), aplikacja oferuje przejrzysty interfejs bez reklam oraz unikalną możliwość zgłaszania własnych produktów do ogólnodostępnej bazy po weryfikacji przez administratora.

## Zespół

| Osoba | GitHub | Część projektu | Issues |
| :--- | :--- | :--- | :--- |
| **Julia Tyrka** | [@juliatyrka](https://github.com/juliatyrka) | Frontend, API integration, Backend FastAPI, Baza danych PostgreSQL (+Docker), Panel Admina | [lista](../../issues?q=assignee:juliatyrka) |


## Technologia

* **Frontend:** React 19+ (Vite) / HTML5 & Modern JavaScript
* **Backend:** Python (FastAPI 0.110+) + SQLAlchemy 2.0
* **Baza Danych:** PostgreSQL 15 (Konteneryzacja: Docker & Docker Compose)
* **Zarządzanie stanem i routing:** React Router / Context API / Axios
* **Dokumentacja API:** Swagger UI (`/docs` generowane automatycznie z FastAPI)

## Funkcjonalności

| # | Funkcja | Issue | Assignee | Etap 
| :---: | :--- | :---: | :---: | :---: 
| 1 | Wyszukiwanie produktów | #3 | M1 – MVP | ✅ Zrobione 
| 2 | Dziennik posiłków i bilans dnia | #4 | M1 – MVP | ✅ Zrobione 
| 3 | Dodawanie własnych produktów przez użytkownika | #5 | M1 – MVP | ✅ Zrobione 
| 4 | Kalkulator zapotrzebowania kalorycznego (BMR / TDEE) | #6 | M2 – Rozszerzenie | ✅ Zrobione 
| 5 | Panel moderacji administratora | #7 | M2 – Rozszerzenie | ✅ Zrobione 
| 6 | Rejestracja, logowanie i role użytkowników (JWT) | #8 | M3 – Bezpieczeństwo | ✅ Zrobione 

### Szczegóły funkcji:
1. **Wyszukiwanie produktów:** wyszukiwarka z opóźnieniem (debounce 300 ms) i `AbortController`, łącząca lokalne API, własne produkty użytkowników oraz Open Food Facts. Wartości kcal i B/W/T są przeliczane na bieżąco dla podanej gramatury.
2. **Dziennik posiłków:** widok dzienny grupujący wpisy według posiłków (Śniadanie, Drugie śniadanie, Obiad, Kolacja, Przekąska), z sumą kalorii i makroskładników oraz paskiem postępu względem celu. Możliwość przeglądania poprzednich dni.
3. **Własne produkty:** formularz z walidacją zakresów (kcal 0–900, każdy makroskładnik 0–100 g, `B + W + T ≤ 100 g`). Nowy produkt dostaje status „oczekuje” i jest widoczny w wyszukiwarce dla autora, a dla pozostałych po zatwierdzeniu.
4. **Kalkulator:** BMR według wzoru Mifflin-St Jeor, TDEE na podstawie współczynnika aktywności (PAL), korekta pod cel (redukcja / utrzymanie / masa) i zapis wyniku jako dziennego celu.
5. **Panel moderacji:** zatwierdzanie i odrzucanie produktów zgłoszonych przez użytkowników (dostępny tylko dla roli `ADMIN`).
6. **Konta i role:** formularze logowania i rejestracji, role `USER` / `ADMIN`, ochrona tras (`ProtectedRoute`) oraz szybkie logowanie demonstracyjne.

---

## Architektura

**Widoki**
| Ścieżka | Opis | Dostęp |
| :--- | :--- | :--- |
| `/login` | Logowanie i rejestracja | publiczny |
| `/dziennik` | Wyszukiwarka produktów, podsumowanie dnia i lista posiłków | zalogowany |
| `/produkty/nowy` | Dodawanie własnego produktu | zalogowany |
| `/kalkulator` | Kalkulator BMR / TDEE | zalogowany |
| `/admin` | Panel moderacji produktów | `ADMIN` |

Pozostałe ścieżki przekierowują do `/dziennik` (zalogowany) lub `/login`.

**Dane i Stan:**
* **Stan globalny:** Dane zalogowanego użytkownika, wybrana data w dzienniku, stan podsumowania makroskładników.
* **Baza danych:** PostgreSQL pod zarządzaniem SQLAlchemy (tabele: `users`, `products`, `daily_logs`, `log_entries`).
* **Komunikacja:** Zapytania `HTTP/REST` realizowane za pomocą biblioteki Axios z backendem FastAPI na porcie `8000`.

## 🚀 Uruchomienie projektu lokalnie
### Wymagania

* Docker i Docker Compose
* Python 3.11+
* Node.js 20.19+ (lub 22.12+) oraz npm. Wymaga tego Vite 8.

### 1. Zmienne środowiskowe

W głównym katalogu repozytorium utwórz plik `.env` na podstawie `.env.example`:

```bash
cp .env.example .env
```

Domyślna zawartość:

```env
DB_HOST=localhost
DB_PORT=5435
DB_NAME=fit_tracker_db
DB_USER=fit_user
DB_PASSWORD=fit_password
```

W katalogu `frontend/` utwórz plik `.env`:

```env
VITE_API_URL=http://localhost:8000
```

> Pliki `.env` są ignorowane przez Gita. Dla własnych wdrożeń zmień hasło do bazy.

### 2. Baza danych (PostgreSQL)

```bash
docker-compose up -d
```

Skrypty z katalogu `init-scripts/` wykonują się tylko przy pierwszym uruchomieniu na pustym wolumenie. Aby zainicjalizować bazę od nowa:

```bash
docker-compose down -v && docker-compose up -d
```

### 3. Backend (FastAPI)

```bash
cd backend
python -m venv venv

# Windows (PowerShell):
.\venv\Scripts\activate
# Linux / macOS:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
Swagger UI: <http://localhost:8000/docs>

### 4. Frontend (React + Vite)

W osobnym terminalu:

```bash
cd frontend
npm install
npm run dev
```

Aplikacja: <http://localhost:5173>

### Szybki start bez backendu

Frontend działa także bez uruchomionego backendu: wpisy dziennika są wtedy zapisywane lokalnie, a wyszukiwarka korzysta z produktów własnych i Open Food Facts.

