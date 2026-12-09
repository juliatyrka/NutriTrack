# 🥗 NutriTrack

Dla osób dbających o zdrowie i sylwetkę, które chcą precyzyjnie kontrolować dzienny bilans kaloryczny i makroskładniki bez marnowania czasu na skomplikowane interfejsy.

## O projekcie

NutriTrack to aplikacja webowa do prowadzenia dziennika odżywiania. Użytkownik wyszukuje produkty (baza lokalna, własne produkty, Open Food Facts), dodaje je do posiłków, przegląda bilans kalorii i makroskładników dla wybranego dnia oraz wylicza zapotrzebowanie kaloryczne (BMR / TDEE). W odróżnieniu od komercyjnych alternatyw (np. MyFitnessPal) aplikacja nie ma reklam, a użytkownik może zgłaszać własne produkty, które przed publikacją zatwierdza administrator.

## Zespół

| Osoba | GitHub | Część projektu | Issues |
| :--- | :--- | :--- | :--- |
| **Julia Tyrka** | [@juliatyrka](https://github.com/juliatyrka) | Frontend, integracja API, backend FastAPI, baza PostgreSQL (Docker), panel admina | [lista](../../issues?q=assignee:juliatyrka) |

## Technologia

* **Frontend:** React 19 (Vite), React Router, Context API, Axios
* **Backend:** Python, FastAPI, SQLAlchemy 2.0
* **Baza danych:** PostgreSQL 15 (Docker Compose)
* **Dokumentacja API:** Swagger UI (`/docs`, generowana przez FastAPI)

## Funkcjonalności

| # | Funkcja | Issue | Assignee | MoSCoW | Status |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Wyszukiwanie produktów i dodawanie do dziennika | [#3](../../issues/3) | @juliatyrka | MUST | ✅ |
| 2 | Dziennik posiłków i bilans dnia | [#4](../../issues/4) | @juliatyrka | MUST | ✅ |
| 3 | Dodawanie własnych produktów | [#5](../../issues/5) | @juliatyrka | MUST | ✅ |
| 4 | Kalkulator zapotrzebowania (BMR / TDEE) | [#6](../../issues/6) | @juliatyrka | SHOULD | ✅ |
| 5 | Panel moderacji administratora | [#7](../../issues/7) | @juliatyrka | SHOULD | ✅ |
| 6 | Logowanie demonstracyjne i role użytkowników | [#8](../../issues/8) | @juliatyrka | MUST | ✅ |

<<<<<<< HEAD
### Szczegóły funkcji:
1. **Wyszukiwanie produktów:** wyszukiwarka z opóźnieniem (debounce 300 ms) i `AbortController`, łącząca lokalne API, własne produkty użytkowników oraz Open Food Facts. Wartości kcal i B/W/T są przeliczane na bieżąco dla podanej gramatury.
2. **Dziennik posiłków:** widok dzienny grupujący wpisy według posiłków (Śniadanie, Drugie śniadanie, Obiad, Kolacja, Przekąska), z sumą kalorii i makroskładników oraz paskiem postępu względem celu. Możliwość przeglądania poprzednich dni.
3. **Własne produkty:** formularz z walidacją zakresów (kcal 0–900, każdy makroskładnik 0–100 g, `B + W + T ≤ 100 g`). Nowy produkt dostaje status „oczekuje” i jest widoczny w wyszukiwarce dla autora, a dla pozostałych po zatwierdzeniu.
4. **Kalkulator:** BMR według wzoru Mifflin-St Jeor, TDEE na podstawie współczynnika aktywności (PAL), korekta pod cel (redukcja / utrzymanie / masa) i zapis wyniku jako dziennego celu.
5. **Panel moderacji:** zatwierdzanie i odrzucanie produktów zgłoszonych przez użytkowników (dostępny tylko dla roli `ADMIN`).
6. **Konta i role:** formularze logowania i rejestracji, role `USER` / `ADMIN`, ochrona tras (`ProtectedRoute`) oraz szybkie logowanie demonstracyjne.
=======
### Szczegóły funkcji

1. **Wyszukiwanie produktów:** wyszukiwarka z opóźnieniem (debounce 300 ms) i `AbortController`, łącząca lokalne API, własne produkty i Open Food Facts (zapytania równoległe). Przelicza kcal i B/W/T na bieżąco dla podanej gramatury. Produkty bez kcal są oznaczone „brak danych”.
2. **Dziennik posiłków:** widok dnia z grupowaniem po posiłkach, sumą kalorii i makroskładników oraz paskiem postępu. Można przeglądać poprzednie dni. Dane są osobne dla każdego konta.
3. **Własne produkty:** formularz (wartości na 100 g) z walidacją (`B + W + T ≤ 100 g`). Produkt ma status „oczekuje” i jest widoczny tylko dla autora do czasu zatwierdzenia.
4. **Kalkulator:** BMR i TDEE wg wzoru Mifflin-St Jeor oraz współczynnika aktywności (PAL), z możliwością zapisania wyniku jako dziennego celu.
5. **Moderacja:** zatwierdzanie i odrzucanie zgłoszonych produktów (rola `ADMIN`).
6. **Logowanie demonstracyjne:** formularze logowania i rejestracji oraz ochrona tras (`ProtectedRoute`) z rolami `USER` / `ADMIN`.

### Ograniczenia obecnej wersji

* Logowanie jest demonstracyjne: hasło nie jest weryfikowane, a rolę wybiera się w formularzu. Prawdziwe uwierzytelnianie (JWT) jest w planach.
* Dziennik, własne produkty, moderacja i dzienny cel są przechowywane w `localStorage` przeglądarki. Backend dodatkowo zapisuje wpisy dziennika w PostgreSQL (gdy jest dostępny).
* Cele makroskładników (białko / węglowodany / tłuszcze) są w planach, obecnie działa cel kaloryczny.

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
**Widoki:**
* `/login` – logowanie i rejestracja
* `/dziennik` – dziennik dnia z wyszukiwarką produktów
* `/produkty/nowy` – dodawanie własnego produktu
* `/kalkulator` – kalkulator BMR / TDEE
* `/admin` – moderacja produktów (tylko rola `ADMIN`)
>>>>>>> 1f0f8b7 (Porządki: usunięcie plików szablonu Vite)

**Dane i stan:**
* **Stan globalny (Context API):** zalogowany użytkownik, wybrany dzień, wpisy dziennika, cel kaloryczny, własne produkty.
* **Baza danych:** PostgreSQL / SQLAlchemy (tabele: `users`, `products`, `daily_logs`, `log_entries`).
* **Komunikacja:** HTTP/REST przez Axios z backendem FastAPI (port `8000`) oraz z publicznym API Open Food Facts.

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

## 🚀 Uruchomienie lokalnie

### Wymagania
- Docker i Docker Compose
- Python 3.11+
- Node.js 20+ i npm

### 1. Zmienne środowiskowe

Skopiuj `.env.example` do `.env` w głównym katalogu:
>>>>>>> 1f0f8b7 (Porządki: usunięcie plików szablonu Vite)
```env
DB_HOST=localhost
DB_PORT=5435
DB_NAME=fit_tracker_db
DB_USER=fit_user
DB_PASSWORD=fit_password
```

### 2. Baza danych
>>>>>>> 1f0f8b7 (Porządki: usunięcie plików szablonu Vite)
```bash
docker-compose up -d
```
Aby zresetować bazę i załadować dane startowe od nowa: `docker-compose down -v && docker-compose up -d`.

<<<<<<< HEAD
Skrypty z katalogu `init-scripts/` wykonują się tylko przy pierwszym uruchomieniu na pustym wolumenie. Aby zainicjalizować bazę od nowa:

```bash
docker-compose down -v && docker-compose up -d
```

### 3. Backend
>>>>>>> 1f0f8b7 (Porządki: usunięcie plików szablonu Vite)
```bash
cd backend
python -m venv venv
# Windows (PowerShell): .\venv\Scripts\activate
# Linux / macOS: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Swagger UI: <http://localhost:8000/docs>

### 4. Frontend (React + Vite)

W osobnym terminalu:

Swagger UI: `http://localhost:8000/docs`.

### 4. Frontend
>>>>>>> 1f0f8b7 (Porządki: usunięcie plików szablonu Vite)
```bash
cd frontend
npm install
npm run dev
```
Aplikacja: <http://localhost:5173>

### Szybki start bez backendu

Frontend działa także bez uruchomionego backendu: wpisy dziennika są wtedy zapisywane lokalnie, a wyszukiwarka korzysta z produktów własnych i Open Food Facts.

Aplikacja: `http://localhost:5173`.
>>>>>>> 1f0f8b7 (Porządki: usunięcie plików szablonu Vite)
