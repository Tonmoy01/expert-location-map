import { Map } from '../../components/ui/map';
import type { Route } from './+types/home';
import { MarkersExample } from './markers';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'New React Router App' },
    { name: 'description', content: 'Welcome to React Router!' },
  ];
}

export default function Home() {
  return (
    <div className='h-dvh w-full'>
      <MarkersExample />
    </div>
  );
}
