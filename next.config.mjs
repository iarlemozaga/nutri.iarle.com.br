/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: { unoptimized: true },
    //basePath: '/iarlemozaga', // ← Nome exato do projeto no GitLab
    trailingSlash: true,                  // ← Essencial para rotas funcionarem
};

export default nextConfig;
