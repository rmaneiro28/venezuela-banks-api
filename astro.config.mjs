// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import vercel from '@astrojs/vercel';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    integrations: [
        starlight({
            title: 'API Bancos de Venezuela',
            social: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/rmaneiro28/venezuela-banks-api' },
            ],
            customCss: [
                './src/styles/custom.css',
            ],
            sidebar: [
                {
                    label: 'Inicio',
                    link: '/',
                    badge: { text: '', variant: 'note' }
                },
                {
                    label: 'Bancos',
                    items: [
                        {
                            label: 'Obtener Bancos',
                            slug: 'endpoints/bancos',
                            badge: { text: 'GET', variant: 'success' }
                        },
                        {
                            label: 'Obtener Banco por Código',
                            slug: 'endpoints/banco',
                            badge: { text: 'GET', variant: 'success' }
                        },
                    ],
                },
            ],
        }),
    ],

    adapter: vercel(),

    vite: {
        plugins: [tailwindcss()],
    },
});