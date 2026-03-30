/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
        unoptimized: true,
    },
    // ⚠️ Se o seu site for hospedado em um subdiretório (ex: https://username.gitlab.io/nome-do-projeto), descomente a linha abaixo e troque "NOME_DO_PROJETO" pelo nome do seu repositório.
    // basePath: '/NOME_DO_PROJETO',
};
export default nextConfig;
