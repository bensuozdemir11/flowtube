# GitHub and deployment

Create an empty GitHub repository named `flowtube`. From the extracted folder run:

```sh
git init
git add .
git commit -m "Initial FlowTube simulation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/flowtube.git
git push -u origin main
```

Replace YOUR-USERNAME. Authenticate via GitHub if prompted. In repository Settings → Pages, choose Deploy from a branch, main, /(root), Save. GitHub provides the published URL. The application uses relative asset paths and needs no build or environment variables. Alternatively import the repository into Vercel as a static project (no framework or build command).
