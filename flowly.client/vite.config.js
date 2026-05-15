import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import fs from 'fs';
import path from 'path';
import child_process from 'child_process';
import { env } from 'process';

const baseFolder =
    env.APPDATA !== undefined && env.APPDATA !== ''
        ? `${env.APPDATA}/ASP.NET/https`
        : `${env.HOME}/.aspnet/https`;

const certificateName = "flowly.client";
const certFilePath = path.join(baseFolder, `${certificateName}.pem`);
const keyFilePath = path.join(baseFolder, `${certificateName}.key`);

if (!fs.existsSync(baseFolder)) {
    fs.mkdirSync(baseFolder, { recursive: true });
}

if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
    if (0 !== child_process.spawnSync('dotnet', [
        'dev-certs',
        'https',
        '--export-path',
        certFilePath,
        '--format',
        'Pem',
        '--no-password',
    ], { stdio: 'inherit', }).status) {
        throw new Error("Could not create certificate.");
    }
}

const ingestionTarget    = env["services__flowly-ingestion__https__0"] ?? 'https://localhost:7246';
const apiTarget          = env["services__flowly-server__https__0"]    ?? 'https://localhost:7245';
const dashboardRemoteUrl = env["services__flowly-dashboard__https__0"] ?? 'https://localhost:56311';
const aiRemoteUrl        = env["services__flowly-ai-mfe__https__0"]    ?? 'https://localhost:56312';

export default defineConfig(({ mode }) => ({
    plugins: [
        plugin(),
        federation({
            name: 'flowly_shell',
            filename: 'remoteEntry.js',
            dts: false,
            exposes: {
                './design': './src/memphis/index.js',
                './auth':   './src/auth/index.js',
            },
            remotes: {
                flowly_dashboard: {
                    type: 'module',
                    name: 'flowly_dashboard',
                    entry: mode === 'production'
                        ? '/mfe/dashboard/remoteEntry.js'
                        : `${dashboardRemoteUrl}/remoteEntry.js`,
                },
                flowly_ai: {
                    type: 'module',
                    name: 'flowly_ai',
                    entry: mode === 'production'
                        ? '/mfe/ai/remoteEntry.js'
                        : `${aiRemoteUrl}/remoteEntry.js`,
                },
            },
            shared: {
                react:              { singleton: true, requiredVersion: '^19.2.4' },
                'react-dom':        { singleton: true, requiredVersion: '^19.2.4' },
                'react-router-dom': { singleton: true, requiredVersion: '^7.15.0' },
            },
        }),
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
        outDir: path.resolve(__dirname, '../Flowly.Server/wwwroot'),
        emptyOutDir: true,
    },
    server: {
        proxy: {
            '^/v1/events':    { target: ingestionTarget, secure: false, ws: true },
            '^/v1/dashboard': { target: apiTarget,       secure: false },
            '^/v1/ask':       { target: apiTarget,       secure: false },
            '^/v1/apps':      { target: apiTarget,       secure: false },
            '^/v1/admin':     { target: apiTarget,       secure: false },
            '^/v1/me':        { target: apiTarget,       secure: false },
            '^/auth':         { target: apiTarget,       secure: false },
        },
        port: parseInt(env.DEV_SERVER_PORT || '56310'),
        https: {
            key: fs.readFileSync(keyFilePath),
            cert: fs.readFileSync(certFilePath),
        },
        cors: true,
    },
}));
