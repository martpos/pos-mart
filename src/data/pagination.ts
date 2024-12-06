import { Pagination } from '@/models/services';

export const DEFAULT_PAGINATION: Pagination = {
  docs: [],
  canNextPage: false,
  canPrevPage: false,
  can_next_page: false,
  can_prev_page: false,
  current_page: 0,
  limit: 10,
  total_items: 0,
  total_page: 1,
};
