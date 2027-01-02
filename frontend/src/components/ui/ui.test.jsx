import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';
import {
  Accordion,
  Button,
  Chip,
  Field,
  Input,
  ProgressBar,
  Segmented,
  Select,
  Skeleton,
  Table,
  Textarea,
  Toast,
} from './index.js';

describe('UI primitives', () => {
  test('Button renders variants, small size, and router links', () => {
    render(
      <MemoryRouter>
        <Button variant="gold" size="sm">
          Gold action
        </Button>
        <Button variant="danger">Delete</Button>
        <Button to="/services" variant="ghost">
          Browse
        </Button>
      </MemoryRouter>,
    );

    const gold = screen.getByRole('button', { name: 'Gold action' });
    expect(gold).toHaveClass('wp-btn--gold', 'wp-btn--sm');
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass('wp-btn--danger');
    expect(screen.getByRole('link', { name: 'Browse' })).toHaveAttribute('href', '/services');
  });

  test('Chip renders all variants', () => {
    render(
      <>
        <Chip variant="ok">Verified</Chip>
        <Chip variant="warn">Draft</Chip>
        <Chip variant="demo">Demo data</Chip>
        <Chip variant="glass">Glass</Chip>
        <Chip>Soon</Chip>
      </>,
    );

    expect(screen.getByText('Verified').parentElement).toHaveClass('wp-chip--ok');
    expect(screen.getByText('Draft').parentElement).toHaveClass('wp-chip--warn');
    expect(screen.getByText('Demo data').parentElement).toHaveClass('wp-chip--demo');
    expect(screen.getByText('Glass').parentElement).toHaveClass('wp-chip--glass');
    expect(screen.getByText('Soon').parentElement).toHaveClass('wp-chip');
  });

  test('Field wires label, aria-invalid, and error alert to Input', () => {
    render(
      <Field label="Email" error="Enter a valid email.">
        <Input type="email" />
      </Field>,
    );

    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email.');
  });

  test('Select and Textarea render options and value', () => {
    render(
      <>
        <Select
          aria-label="Category"
          defaultValue="civil"
          options={[
            { value: 'id', label: 'Identity' },
            { value: 'civil', label: 'Civil' },
          ]}
        />
        <Textarea aria-label="Note" defaultValue="Sample note" />
      </>,
    );

    expect(screen.getByLabelText('Category')).toHaveValue('civil');
    expect(screen.getByLabelText('Note')).toHaveValue('Sample note');
  });

  test('Table renders rows and empty message', () => {
    const columns = [
      { key: 'name', label: 'Name' },
      { key: 'cost', label: 'Cost', align: 'right' },
    ];
    const { rerender } = render(
      <Table columns={columns} rows={[{ id: 1, name: 'Row A', cost: 'Demo' }]} />,
    );
    expect(screen.getByText('Row A')).toBeInTheDocument();

    rerender(<Table columns={columns} rows={[]} emptyMessage="Nothing here" />);
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  test('ProgressBar sets accessible progress attributes', () => {
    render(<ProgressBar value={2} max={3} label="Documents" showText="2 of 3 ready" />);
    const bar = screen.getByRole('progressbar', { name: 'Documents' });
    expect(bar).toHaveAttribute('aria-valuenow', '2');
    expect(bar).toHaveAttribute('aria-valuemax', '3');
    expect(screen.getByText('2 of 3 ready')).toBeInTheDocument();
  });

  test('Segmented supports click and keyboard navigation', () => {
    const onChange = vi.fn();
    render(
      <Segmented
        ariaLabel="Language"
        value="en"
        onChange={onChange}
        options={[
          { value: 'en', label: 'English' },
          { value: 'am', label: 'አማርኛ' },
        ]}
      />,
    );

    const enTab = screen.getByRole('tab', { name: 'English' });
    expect(enTab).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(enTab, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledWith('am');
  });

  test('Accordion toggles panels with aria-expanded', () => {
    render(
      <Accordion
        items={[
          { id: 'q1', title: 'Question 1', content: 'Answer 1' },
          { id: 'q2', title: 'Question 2', content: 'Answer 2', defaultOpen: true },
        ]}
      />,
    );

    const btn1 = screen.getByRole('button', { name: 'Question 1' });
    expect(btn1).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn1);
    expect(btn1).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Answer 1')).toBeVisible();
  });

  test('Toast renders alert variant and calls onClose', () => {
    const onClose = vi.fn();
    render(<Toast variant="error" title="Oops" message="Failed" duration={0} onClose={onClose} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Oops');
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('Skeleton renders stacked lines', () => {
    const { container } = render(<Skeleton variant="line" lines={3} />);
    expect(container.querySelectorAll('.wp-skeleton--line')).toHaveLength(3);
  });
});
