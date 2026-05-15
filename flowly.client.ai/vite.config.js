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

const certificateName = 'flowly.client.ai';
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

const apiTarget   = env['services__flowly-server__https__0'] ?? 'https://localhost:7245';
const shellOrigin = env['services__flowly-client__https__0'] ?? 'https://localhost:56310';

export default defineConfig(({ mode }) => ({
    plugins: [
        plugin(),
        federation({
            name: 'flowly_ai',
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
        outDir: path.resolve(__dirname, '../Flowly.Server/wwwroot/mfe/ai'),
        emptyOutDir: true,
    },
    server: {
        proxy: {
            '^/v1/ask': { target: apiTarget, secure: false },
            '^/auth':   { target: apiTarget, secure: false },
        },
        port: parseInt(env.DEV_SERVER_PORT || '56312'),
        https: {
            key: fs.readFileSync(keyFilePath),
            cert: fs.readFileSync(certFilePath),
        },
        cors: true,
    },
}));
