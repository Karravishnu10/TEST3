# 🛒 Online Shopping Application

A full-stack **Online Shopping** web application built using **SAP Cloud Application Programming Model (CAP)** with a Node.js backend and SAPUI5/HTML frontend, designed for deployment on **SAP Business Technology Platform (BTP)**.

---

## 📁 Project Structure


---

## 🚀 Tech Stack

| Layer       | Technology                              |
|-------------|------------------------------------------|
| Frontend    | HTML5, CSS3, JavaScript (SAPUI5/Fiori)   |
| Backend     | Node.js, SAP CAP (CDS Services)          |
| Data Model  | CAP CDS (Core Data Services)             |
| Deployment  | SAP BTP (Cloud Foundry), MTA Build Tool  |

---

## ✨ Features

- 📦 Product listing and catalog browsing
- 🛒 Shopping cart management
- 📋 Order placement and tracking
- 🔧 RESTful OData services via SAP CAP
- 🌐 Deployable to SAP BTP Cloud Foundry environment

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [SAP CAP CLI](https://cap.cloud.sap/docs/get-started/) — `npm install -g @sap/cds-dk`
- [MTA Build Tool](https://github.com/SAP/cloud-mta-build-tool) (for BTP deployment)
- SAP BTP account (for cloud deployment)

---

## 📦 Installation

1. **Clone the repository:**
```bash
   git clone https://github.com/Karravishnu10/online-shopping-.git
   cd online-shopping-
```

2. **Install dependencies:**
```bash
   npm install
```

---

## ▶️ Running Locally

Start the CAP development server with live reload:

```bash
cds watch
```

> In VS Code: go to **Terminal → Run Task → cds watch**

The application will be available at: `http://localhost:4004`

---

## 🏗️ Build for Production

```bash
npm ci
npx cds build --production
```

---

## ☁️ Deploying to SAP BTP (Cloud Foundry)

1. **Build the MTA archive:**
```bash
   mbt build
```

2. **Deploy to Cloud Foundry:**
```bash
   cf deploy mta_archives/<your-archive>.mtar
```

> Make sure you are logged in to your CF space via `cf login` before deploying.

---

## 📂 Key Files Explained

| File/Folder        | Purpose                                              |
|--------------------|------------------------------------------------------|
| `app/`             | Frontend UI (HTML, CSS, JavaScript / SAPUI5 views)   |
| `db/schema.cds`    | Entity definitions — Products, Orders, Customers     |
| `srv/`             | OData service definitions and custom handlers        |
| `mta.yaml`         | Deployment config for SAP BTP Cloud Foundry          |
| `package.json`     | Node.js project config and CAP dependencies          |

---

## 📖 Learn More

- [SAP CAP Documentation](https://cap.cloud.sap/docs/get-started/)
- [SAP BTP Getting Started](https://developers.sap.com/tutorials/btp-cockpit-setup.html)
- [MTA Build Tool](https://sap.github.io/cloud-mta-build-tool/)
- [SAPUI5 Documentation](https://ui5.sap.com/)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source. Feel free to use and modify it for your own learning and projects.

---

## 👤 Author

**Karravishnu10**  
GitHub: [@Karravishnu10](https://github.com/Karravishnu10)


