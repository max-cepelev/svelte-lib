<script lang="ts">
type TRow = $$Generic;

import { Row } from '../Row';
import { State } from '../State';

import type { BodyProps } from './types';

let {
  isError,
  isLoading,
  emptyState,
  errorState,
  columns,
  rows,
  rowHeight,
  keyId,
  onRowClick,
  onRetry,
}: BodyProps<TRow> = $props();

const isEmpty = $derived(rows.length === 0);
const isStateVisible = $derived(isError || isLoading || isEmpty);
</script>

{#if isStateVisible}
  <tbody class="container">
    <State
      {emptyState}
      {errorState}
      {isEmpty}
      {isError}
      {isLoading}
      columnsLength={columns.length}
      {onRetry}
    />
  </tbody>
{:else}
  <tbody class="container">
    {#each rows as row, index (`${row[keyId]}`)}
      <Row
        {row}
        rowId={String(row[keyId])}
        {rowHeight}
        {columns}
        {onRowClick}
        rowIndex={index}
      />
    {/each}
  </tbody>
{/if}

<style>
@layer max-ts-svelte-components {
  .container {
    height: 100%;
    margin: 0;
    padding: 0;
    scroll-behavior: smooth;
    list-style: none;
  }
}
</style>
