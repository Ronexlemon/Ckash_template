# Ckash_template

> Ckash template — a template that showcases how dApps should be built inside the Ckash wallet, as well as for developers testing their dApps.

##  Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Testing](#testing)
- [Chains](#chains)
- [Contributing](#contributing)
- [License](#license)

---

##  Installation

```bash
git clone https://github.com/Ronexlemon/Ckash_template.git
cd Ckash_template
yarn install
```

---

##  Usage

```bash
yarn dev
# or
npm run dev
```

---

##  Testing

1. Once running on localhost, forward the port using **ngrok**:

```bash
ngrok http 3000
```

2. Navigate to **Settings → About → Test App** and paste the forwarded URL.
3. Your dApp will open automatically.

---

##  Supported Chains

- Celo Sepolia
- Base Sepolia
- Arbitrum Sepolia
- Polygon Amoy

---

##  Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

##  License

This project is licensed under the [MIT License](LICENSE).