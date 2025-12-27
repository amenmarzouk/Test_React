import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { CategoryCreateView } from 'src/sections/categories/view/category-create-view';

// ----------------------------------------------------------------------

const metadata = { title: `Create a new category | Dashboard - ${CONFIG.appName}` };

export default function NewCategory() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CategoryCreateView />
    </>
  );
}
