<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { useCountry } from '../composables/internal/useCountry.svelte.js';
  import { useFormatter } from '../composables/internal/useFormatter.svelte.js';
  import { useValidationHint } from '../composables/internal/useValidationHint.svelte.js';
  import { useInputHandlers } from '../composables/internal/useInputHandlers.svelte.js';
  import { useCountrySelector } from '../composables/internal/useCountrySelector.svelte.js';
  import { useCopyAction } from '../composables/internal/useCopyAction.svelte.js';
  import { useTheme } from '../composables/internal/useTheme.svelte.js';

  import type { PhoneInputProps } from '../types.js';

  let {
    value = $bindable(''),
    id,
    name,
    country: propCountry,
    detect = true,
    locale: propLocale,
    size = 'normal',
    theme = 'auto',
    disabled = false,
    readonly = false,
    showCopy = true,
    showClear = false,
    withValidity = true,
    searchPlaceholder = 'Search country or code...',
    noResultsText = 'No countries found',
    clearButtonLabel = 'Clear phone number',
    dropdownClass = '',
    disableDefaultStyles = false,
    onchange,
    oncountrychange,
    onvalidationchange,
    onfocus,
    onblur,
    oncopy,
    onclear,
    flag,
    copysvg,
    clearsvg,
    actionsbefore,
    class: extraClass,
    ...restProps
  }: PhoneInputProps = $props();

  // --- Refs ---
  let rootEl = $state<HTMLDivElement | null>(null);
  let telEl = $state<HTMLInputElement | null>(null);
  let liveEl = $state<HTMLDivElement | null>(null);
  let dropdownEl = $state<HTMLDivElement | null>(null);
  let searchEl = $state<HTMLInputElement | null>(null);
  let selectorEl = $state<HTMLButtonElement | null>(null);

  // --- Composables (keep as objects to preserve reactive getter chains) ---
  const countryData = useCountry({
    country: () => propCountry,
    locale: () => propLocale,
    detect: () => detect,
    onCountryChange: (...args) => oncountrychange?.(...args)
  });

  const formatterData = useFormatter({
    country: () => countryData.country,
    value: () => value,
    onChange: (v) => (value = v),
    onPhoneChange: (...args) => onchange?.(...args),
    onValidationChange: (...args) => onvalidationchange?.(...args)
  });

  const validationHint = useValidationHint();

  const inactive = $derived(disabled || readonly);
  const incomplete = $derived(validationHint.showValidationHint && formatterData.shouldShowWarn);
  const showCopyButton = $derived(showCopy && !formatterData.isEmpty && !disabled);
  const showClearButton = $derived(showClear && !formatterData.isEmpty && !inactive);

  const copyData = useCopyAction({
    liveRef: () => liveEl,
    fullFormatted: () => formatterData.fullFormatted,
    onCopy: (...args) => oncopy?.(...args)
  });

  const focusInput = () => tick().then(() => telEl?.focus());

  const selectorData = useCountrySelector({
    rootRef: () => rootEl,
    dropdownRef: () => dropdownEl,
    searchRef: () => searchEl,
    selectorRef: () => selectorEl,
    locale: () => countryData.locale,
    countryOption: () => propCountry,
    inactive: () => inactive,
    onSelectCountry: countryData.setCountry,
    onAfterSelect: focusInput
  });
  let dropdownId = $state<string>(''); // Migrate to $props.id() once we stop supporting Svelte < 5.20.0
  onMount(() => {
    dropdownId = Math.random().toString(36).slice(2, 10);
  });
  const listboxId = $derived(`pi-options-${dropdownId}`);
  const dropdownElementId = $derived(`pi-dropdown-${dropdownId}`);
  const getOptionId = (idx: number) => `pi-option-${dropdownId}-${idx}`;
  const activeOptionId = $derived(
    selectorData.dropdownOpen && selectorData.filteredCountries[selectorData.focusedIndex]
      ? getOptionId(selectorData.focusedIndex)
      : undefined
  );

  const inputHandlers = useInputHandlers({
    formatter: () => formatterData.formatter,
    digits: () => formatterData.digits,
    inactive: () => inactive,
    onChange: (v) => (value = v),
    onEdit: countryData.onEdit,
    scheduleValidationHint: validationHint.scheduleValidationHint
  });

  const handleFocus = (e: FocusEvent) => {
    validationHint.clearValidationHint(false);
    selectorData.closeDropdown();
    onfocus?.(e);
  };

  const handleBlur = (e: FocusEvent) => onblur?.(e);

  export function focus() {
    focusInput();
  }
  export function blur() {
    telEl?.blur();
  }
  export function clear() {
    countryData.onEdit();
    value = '';
    validationHint.clearValidationHint();
    onclear?.();
  }
  export function selectCountry(code?: string | null) {
    countryData.setCountry(code);
  }
  export function getFullNumber() {
    return formatterData.full;
  }
  export function getFullFormattedNumber() {
    return formatterData.fullFormatted;
  }
  export function getDigits() {
    return formatterData.digits;
  }
  export function isValid() {
    return formatterData.isComplete;
  }
  export function isComplete() {
    return formatterData.isComplete;
  }

  const handleClearClick = () => {
    clear();
    focusInput();
  };

  const themeData = useTheme({
    theme: () => theme
  });

  // Svelte versions before 5.16 require a string for the class attribute.
  const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

  const rootClasses = $derived(
    classes(
      'desource-phone-input',
      `size-${size}`,
      themeData.themeClass,
      disabled && 'is-disabled',
      readonly && 'is-readonly',
      disableDefaultStyles && 'is-unstyled',
      withValidity && incomplete && 'is-incomplete',
      withValidity && formatterData.isComplete && 'is-complete',
      extraClass
    )
  );

  const dropdownClasses = $derived(
    classes(
      'desource-phone-dropdown',
      dropdownClass,
      themeData.themeClass,
      selectorData.dropdownOpen && 'is-open',
      disableDefaultStyles && 'is-unstyled'
    )
  );

  const actionsCount = $derived(+showCopyButton + +showClearButton + (actionsbefore ? 1 : 0));
  const canOpenDropdown = $derived(selectorData.hasDropdown && !inactive);
  const renderDropdown = $derived(selectorData.hasDropdown && (!inactive || selectorData.dropdownOpen));

  $effect(() => {
    const node = dropdownEl;
    if (!node) return;
    document.body.appendChild(node);
    return () => node.remove();
  });
</script>

<div
  bind:this={rootEl}
  class={rootClasses}
  {...restProps}
  style:--pi-actions-count={actionsCount}
  role="group"
  aria-label="Phone input"
>
  <!-- Country Selector -->
  <div class="pi-selector">
    <button
      bind:this={selectorEl}
      type="button"
      class={classes('pi-selector-btn', !canOpenDropdown && 'no-dropdown')}
      {disabled}
      tabindex={canOpenDropdown ? undefined : -1}
      aria-label="Selected country: {countryData.country.name} {countryData.country.code}"
      aria-expanded={canOpenDropdown && selectorData.dropdownOpen}
      aria-haspopup={canOpenDropdown ? 'dialog' : undefined}
      aria-controls={dropdownId && canOpenDropdown ? dropdownElementId : undefined}
      onpointerdown={selectorData.handleSelectorPointerDown}
      onkeydown={selectorData.handleSelectorKeydown}
      onclick={selectorData.toggleDropdown}
    >
      <span class="pi-flag" role="img" aria-label="{countryData.country.name} flag">
        {#if flag}{@render flag(countryData.country)}{:else}{countryData.country.flag}{/if}
      </span>
      <span class="pi-code">{countryData.country.code}</span>
      {#if canOpenDropdown}
        <svg
          class={classes('pi-chevron', selectorData.dropdownOpen && 'is-open')}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      {/if}
    </button>
  </div>

  <!-- Input -->
  <div class="pi-input-wrap">
    <input
      bind:this={telEl}
      type="tel"
      inputmode="tel"
      {id}
      {name}
      autocomplete="tel-national"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
      class="pi-input"
      placeholder={formatterData.displayPlaceholder}
      value={formatterData.displayValue}
      {disabled}
      {readonly}
      aria-invalid={incomplete}
      onbeforeinput={inputHandlers.handleBeforeInput}
      oninput={inputHandlers.handleInput}
      onkeydown={inputHandlers.handleKeydown}
      onpaste={inputHandlers.handlePaste}
      onfocus={handleFocus}
      onblur={handleBlur}
    />

    <!-- Actions -->
    <div class="pi-actions" role="toolbar" aria-label="Phone input actions">
      {#if actionsbefore}
        {@render actionsbefore()}
      {/if}

      {#if showCopyButton}
        <button
          type="button"
          class={classes('pi-btn pi-btn-copy', copyData.copied && 'is-copied')}
          aria-label={copyData.copyAriaLabel}
          title={copyData.copyButtonTitle}
          onclick={copyData.onCopyClick}
        >
          {#if copysvg}
            {@render copysvg(copyData.copied)}
          {:else}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d={copyData.copied
                  ? 'M6.5 11.5 3 8 4.06 6.94 6.5 9.38 11.94 3.94 13 5 6.5 11.5Z'
                  : 'M13.5 5.5V13.5H5.5V5.5H13.5ZM13.5 4H5.5C4.67 4 4 4.67 4 5.5V13.5C4 14.33 4.67 15 5.5 15H13.5C14.33 15 15 14.33 15 13.5V5.5C15 4.67 14.33 4 13.5 4ZM9 1H1V11H2.5V2.5H9V1Z'}
                fill="currentColor"
              />
            </svg>
          {/if}
        </button>
      {/if}

      {#if showClearButton}
        <button
          type="button"
          class="pi-btn pi-btn-clear"
          aria-label={clearButtonLabel}
          title={clearButtonLabel}
          onclick={handleClearClick}
        >
          {#if clearsvg}
            {@render clearsvg()}
          {:else}
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M14 1.41 12.59 0 7 5.59 1.41 0 0 1.41 5.59 7 0 12.59 1.41 14 7 8.41 12.59 14 14 12.59 8.41 7Z"
                fill="currentColor"
              />
            </svg>
          {/if}
        </button>
      {/if}
    </div>
  </div>

  <!-- Dropdown -->
  {#if dropdownId && renderDropdown}
    <div
      id={dropdownElementId}
      bind:this={dropdownEl}
      class={dropdownClasses}
      role="dialog"
      aria-modal="false"
      aria-label="Country"
    >
      {#if selectorData.dropdownOpen}
        <div class="pi-search-wrap">
          <input
            bind:this={searchEl}
            name="search"
            class="pi-search"
            role="combobox"
            aria-label="Search"
            aria-expanded="true"
            aria-autocomplete="list"
            placeholder={searchPlaceholder}
            aria-controls={listboxId}
            aria-activedescendant={activeOptionId}
            value={selectorData.search}
            onkeydown={selectorData.handleSearchKeydown}
            oninput={selectorData.handleSearchChange}
          />
          {#if selectorData.search}
            <button type="button" aria-label="Clear search" onclick={selectorData.clearSearch}> × </button>
          {/if}
        </div>
        <ul id={listboxId} class="pi-options" role="listbox" aria-label="Countries" tabindex="-1">
          {#each selectorData.filteredCountries as c, idx (c.id)}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <li
              id={getOptionId(idx)}
              role="option"
              class={classes(
                'pi-option',
                idx === selectorData.focusedIndex && 'is-focused',
                c.id === countryData.country.id && 'is-selected'
              )}
              aria-selected={c.id === countryData.country.id}
              title={c.name}
              onclick={() => selectorData.selectCountry(c.id)}
              onmouseenter={() => selectorData.setFocusedIndex(idx)}
            >
              <span class="pi-flag" role="img" aria-label="{c.name} flag">
                {#if flag}{@render flag(c)}{:else}{c.flag}{/if}
              </span>
              <span class="pi-opt-name">{c.name}</span>
              <span class="pi-opt-code">{c.code}</span>
            </li>
          {/each}
        </ul>
        <div class={selectorData.filteredCountries.length === 0 ? 'pi-empty' : undefined} role="status">
          {selectorData.filteredCountries.length === 0 ? noResultsText : ''}
        </div>
      {/if}
    </div>
  {/if}

  <!-- Screen reader live region -->
  <div bind:this={liveEl} class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
</div>
