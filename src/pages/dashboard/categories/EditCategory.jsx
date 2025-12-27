import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { CONFIG } from 'src/config-global';
import { useGetCategory } from 'src/actions/category';

import { CategoryEditView } from 'src/sections/categories/view/category-edit-view';

// ----------------------------------------------------------------------

const metadata = { title: `Category edit | Dashboard - ${CONFIG.appName}` };
export default function EditCategory() {
  const { id = '' } = useParams();

  const { category } = useGetCategory(id);

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <CategoryEditView category={category} />
    </>
  );
}
