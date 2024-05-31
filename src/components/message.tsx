import * as Icons from 'lucide-react';
import { Render } from './render';
import { ElementType } from 'react';
import clsx from 'clsx';

interface Props {
  condition?: boolean | null | undefined;
  children?: string;
  icon?: keyof typeof Icons;
}

export function Message(props: Props) {
  const { condition, children, icon } = props;
  const IconComponent = icon ? (Icons[icon] as ElementType) : null;

  return (
    <Render condition={condition}>
      <div className="w-full flex-col gap-1 px-5 h-[300px] flex items-center justify-center">
        {IconComponent && (
          <IconComponent
            className={clsx('icon', {
              'animate-spin': icon === 'Loader' || icon === 'Loader2',
            })}
          />
        )}
        <span className="text-sm text-neutral-500">{children}</span>
      </div>
    </Render>
  );
}
