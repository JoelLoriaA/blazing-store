# Blazing Store

Online streetwear store built as a team project for the course IF4101 - Lenguajes para
Aplicaciones Comerciales, Universidad de Costa Rica (2026). Customers browse the catalog, use a
shopping cart and check out with shipping; administrators manage products, categories, brands,
settings, orders and reports.

| Folder | Contents | Stack |
|---|---|---|
| [`backend/`](backend) | REST API with JWT authentication, checkout, orders, PDF invoices and reports | Java 22, Spring Boot 4, SQL Server, iText 7 |
| [`frontend/`](frontend) | Web client for customers and administrators | Angular 21, TypeScript, Bootstrap 5 |

Each folder has its own README with configuration, how to run it and the team's contributions,
and its own `THIRD_PARTY_NOTICES.md`.

## Running locally

1. Start the API from `backend/blazingstore` (port `8084`, context path `/blazing-store`); it
   needs a SQL Server database and the environment variables listed in
   [backend/README.md](backend/README.md). The database schema is not included.
2. Start the client from `frontend/` with `npm install` and `npm start`
   (http://localhost:4200), which calls the API at `http://localhost:8084/blazing-store`.

## Team

Joel Loría Arcia ([JoelLoriaA](https://github.com/JoelLoriaA)), Jared
([jaredCR10](https://github.com/jaredCR10)), Adrián Barboza
([AdrianBarbozaV](https://github.com/AdrianBarbozaV)) and Emanuel Araya
([EmaAraya](https://github.com/EmaAraya)). Each folder's README details who did what.

## Origin

The course used two GitHub Classroom repositories, one for the backend and one for the frontend.
This repository joins cleaned copies of both, keeping their full commit history under
`backend/` and `frontend/`. The branches `joel` and `Jared` are the backend's original work
branches. Credentials and personal data were removed from the whole history, commit e-mails
were replaced with GitHub noreply addresses, and the home page images were replaced with
AI-generated ones (see [frontend/THIRD_PARTY_NOTICES.md](frontend/THIRD_PARTY_NOTICES.md)).

## License

No license has been chosen for this repository yet.
