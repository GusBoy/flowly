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

const certificateName = 'flowly.client.dashboard';
const certFilePath = path.join(baseFolder, `${certificateName}.pem`);
const keyFilePath = path.join(baseFolder, `${certificateName}.key`);

if (!fs.existsSync(baseFolder)) {
    fs.mkdirSync(baseFolder, { recursive: true });
}

if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
    if (
        0 !==
        child_process.spawnSync(
            'dotnet',
            ['dev-certs', 'https', '--export-path', certFilePath, '--format', 'Pem', '--no-password'],
            { stdio: 'inherit' }
        ).status
    ) {
        throw new Error('Could not create certificate.');
    }
}

const ingestionTarget = env['services__flowly-ingestion__https__0'] ?? 'https://localhost:7246';
const apiTarget       = env['services__flowly-server__https__0']    ?? 'https://localhost:7245';
const shellOrigin     = env['services__flowly-client__https__0']    ?? 'https://localhost:56310';

export default defineConfig(({ mode }) => ({
    plugins: [
        plugin(),
        federation({
            name: 'flowly_dashboard',
            filename: 'remoteEntry.js',
            dts: false,
            exposes: {
                './Routes': './src/Routes.jsx',
            },
            remotes: {
                flowly_shell: {
                    type: 'module',
                    name: 'flowly_shell',
                    entry:
                        mode === 'production'
                            ? '/remoteEntry.js'
                            : `${shellOrigin}/remoteEntry.js`,
                },
            },
            shared: {
                react: { singleton: true, requiredVersion: '^19.2.4' },
                'react-dom': { singleton: true, requiredVersion: '^19.2.4' },
                'react-router-dom': { singleton: true, requiredVersion: '^7.15.0' },
            },
        }),
    ],
    build: {
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
        outDir: path.resolve(__dirname, '../Flowly.Server/wwwroot/mfe/dashboard'),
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
        port: parseInt(env.DEV_SERVER_PORT || '56311'),
        https: {
            key: fs.readFileSync(keyFilePath),
            cert: fs.readFileSync(certFilePath),
        },
        cors: true,
    },
}));
