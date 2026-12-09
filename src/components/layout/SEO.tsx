import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    image?: string;
    path?: string;
}

const SITE = 'https://nevinselby.github.io/';

// Updates the tab title and meta per page. index.html carries the static copies that link-preview crawlers read.
export const SEO: React.FC<SEOProps> = ({ title, description, image = `${SITE}og-image.jpg`, path = '' }) => {
    const fullTitle = `${title} | Nevin John Selby`;
    const url = `${SITE}${path}`;
    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
};
