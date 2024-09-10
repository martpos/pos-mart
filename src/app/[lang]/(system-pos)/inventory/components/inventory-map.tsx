/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Message, Render } from '@/components';
import { useSearchInventory } from '@/contexts';
import { useInventories } from '@/hooks';
import { Loader2 } from 'lucide-react';
import { CardInventory } from './card-inventory';
import { NoInventoriesCreated } from './no-inventories';

export function InventoryMap() {
  const { inventories, inventoriesData, hasMoreInventoriesToLoad, noInventoriesCreated } = useInventories();
  const { resultsInventory, isSearchInventory } = useSearchInventory();
  const inventoriesRender = isSearchInventory ? [] : (resultsInventory ?? inventories?.docs);

  return (
    <div className="w-full flex flex-col pb-5">
      <Render condition={!noInventoriesCreated} failed={<NoInventoriesCreated />}>
        <Render
          condition={inventories !== undefined}
          failed={
            <div className="w-full h-[300px] flex justify-center items-center">
              <Loader2 className="stroke-1 animate-spin" />
            </div>
          }
        >
          <Message condition={resultsInventory?.length === 0} icon="SearchX">
            Without results
          </Message>
          <Message condition={isSearchInventory} icon="Loader">
            Searching inventories
          </Message>
          <Message condition={inventoriesData?.code === 404 && !isSearchInventory} icon="PackageX">
            Error getting inventories
          </Message>
          <Render condition={inventoriesRender?.length !== 0 && inventoriesData?.code !== 404}>
            <div className="w-full flex flex-col border rounded-lg overflow-hidden">
              {inventoriesRender?.map((doc, i, arr) => {
                return (
                  <CardInventory key={doc.uuid} index={i} className={i !== arr.length - 1 ? 'border-b' : ''} {...doc} />
                );
              })}
            </div>
          </Render>
          <Render condition={hasMoreInventoriesToLoad}></Render>
        </Render>
      </Render>
    </div>
  );
}
