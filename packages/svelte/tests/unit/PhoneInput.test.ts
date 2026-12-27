/// <reference types="vitest/globals" />
import { render } from '@testing-library/svelte';
import PhoneInput from '@src/components/PhoneInput.svelte';
import type { PhoneInputExposed } from '@src/types';
import { testPhoneInput } from '@common/tests/unit/PhoneInput';
import { tools } from './setup/tools.svelte';
import type { SetupFn } from '@common/tests/unit/PhoneInput';
import PhoneInputSlotsWrapper from './setup/PhoneInputSlotsWrapper.svelte';

const setup: SetupFn = (options = {}) => {
  const onChange = vi.fn();
  const onCountryChange = vi.fn();
  const onCopy = vi.fn();
  const onFocus = vi.fn();
  const onBlur = vi.fn();

  const rendered = options.withCustomRenderers
    ? render(PhoneInputSlotsWrapper, {
        props: {
          initialValue: options.value ?? '2025550199',
          id: options.id,
          name: options.name,
          onfocus: onFocus,
          onblur: onBlur,
          onchange: (data) => onChange(data.digits),
          oncountrychange: onCountryChange,
          oncopy: onCopy
        }
      })
    : render(PhoneInput, {
        props: {
          value: options.value ?? '',
          id: options.id,
          name: options.name,
          detect: options.detect ?? false,
          showClear: options.showClear,
          showCopy: options.showCopy,
          disabled: options.disabled,
          readonly: options.readonly,
          country: options.country,
          disableDefaultStyles: options.disableDefaultStyles,
          onfocus: onFocus,
          onblur: onBlur,
          onchange: (data) => onChange(data.digits),
          oncountrychange: onCountryChange,
          oncopy: onCopy
        }
      });

  const { container, unmount, component } = rendered;

  const ref = component as unknown as PhoneInputExposed;

  return {
    ref,
    onChange,
    onCountryChange,
    onCopy,
    onFocus,
    onBlur,
    container,
    unmount
  };
};

testPhoneInput(setup, tools);

it('removes and restores the dropdown portal when the input is disabled and re-enabled', async () => {
  const { container, rerender, unmount } = render(PhoneInput, { props: { detect: false } });
  const selector = container.querySelector<HTMLButtonElement>('.pi-selector-btn')!;
  const dropdowns = () => document.body.querySelectorAll(':scope > .desource-phone-dropdown');

  await tools.fireEvent.click(selector);
  expect(dropdowns()).toHaveLength(1);
  expect(dropdowns()[0].classList.contains('is-open')).toBe(true);

  await rerender({ disabled: true });
  expect(dropdowns()).toHaveLength(0);
  expect(selector.classList.contains('no-dropdown')).toBe(true);

  await rerender({ disabled: false });
  expect(dropdowns()).toHaveLength(1);
  expect(dropdowns()[0].id).toBe(selector.getAttribute('aria-controls'));
  expect(dropdowns()[0].classList.contains('is-open')).toBe(false);

  unmount();
  expect(dropdowns()).toHaveLength(0);
});
