import { Table } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { PaginationType } from '../data-table';
import { Dispatch, SetStateAction } from 'react';
import PaginationSelection from './pagination-selection';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

interface PaginationAreaProps<TData> {
  table: Table<TData>;
  pagination: PaginationType;
  setPagination: Dispatch<SetStateAction<PaginationType>>;
}

export default function PaginationArea<TData>({
  table,
  pagination,
  setPagination,
}: PaginationAreaProps<TData>) {
  const totalPages = table.getPageCount();
  const currentPage = pagination.pageIndex + 1;

  return (
    <div className='flex items-center justify-between py-4 mt-4'>
      {/* Page size selector */}
      <PaginationSelection
        pagination={pagination}
        setPagination={setPagination}
      />

      {/* Page info and navigation */}
      <div className='flex items-center gap-4'>
        {/* Page info */}
        <div className='text-sm text-gray-500'>
          Page {currentPage} of {totalPages}
        </div>

        {/* Navigation buttons */}
        <div className='flex items-center gap-1'>
          <Button
            variant='outline'
            size='icon'
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            aria-label='Go to first page'
          >
            <ChevronsLeft className='h-4 w-4' />
          </Button>
          <Button
            variant='outline'
            size='icon'
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label='Go to previous page'
          >
            <ChevronLeft className='h-4 w-4' />
          </Button>
          <Button
            variant='outline'
            size='icon'
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label='Go to next page'
          >
            <ChevronRight className='h-4 w-4' />
          </Button>
          <Button
            variant='outline'
            size='icon'
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            aria-label='Go to last page'
          >
            <ChevronsRight className='h-4 w-4' />
          </Button>
        </div>
      </div>
    </div>
  );
}
