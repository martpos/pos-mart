export function LoadingText(
  loading: boolean | null | undefined,
  textInitial: string,
  textLoading: string
) {
  return loading ? textLoading : textInitial;
}
