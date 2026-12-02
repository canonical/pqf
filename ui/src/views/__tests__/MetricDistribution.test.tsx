import { fireEvent, render, screen, within } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import App from '../../App'
import type { FrameworkVersionIndex, Portfolio } from '../../types'

vi.mock('../../hooks/usePortfolio')
import { usePortfolio } from '../../hooks/usePortfolio'

vi.mock('../../hooks/useFrameworkVersions')
import { useFrameworkVersions } from '../../hooks/useFrameworkVersions'

const mockFrameworkVersions: FrameworkVersionIndex = {
  versions: [
    {
      id: 'v0',
      sequence: 0,
      label: 'PQF V0',
      status: 'active',
      description: 'Current framework revision',
      portfolio_url: 'versions/v0/portfolio.json',
      generated_at: '2026-07-23T00:00:00Z',
      contract_digest: 'digest-v0',
    },
  ],
}

const mockPortfolio: Portfolio = {
  generated_at: '2026-07-23T00:00:00Z',
  products: [
    {
      id: 'discourse',
      product_type: 'root',
      name: 'Discourse',
      lifecycle: 'stable',
      target_result: 'silver',
      current_result: 'bronze',
      squad: 'americas',
      is_portfolio_entry: true,
      meets_target: true,
      composed_of: [{ product_id: 'discourse-k8s', excluded_from_parent_medal: false }],
      context_refs: [],
      parent_product_ids: [],
      dimensions: {
        test_verification: {
          result: 'bronze',
          meets_target: true,
          metrics: {},
          composition: [
            {
              product_id: 'discourse-k8s',
              repo: 'canonical/discourse-k8s-operator',
              result: 'silver',
              metrics: { coverage_pct: { state: 'measured', value: 83 }, latest_build_passing: { state: 'measured', value: true } },
              excluded_from_parent_medal: false,
            },
          ],
        },
      },
    },
    {
      id: 'aardvark',
      product_type: 'root',
      name: 'Aardvark',
      lifecycle: 'stable',
      target_result: 'silver',
      current_result: 'bronze',
      squad: 'americas',
      is_portfolio_entry: true,
      meets_target: true,
      composed_of: [{ product_id: 'aardvark-agent', excluded_from_parent_medal: false }],
      context_refs: [],
      parent_product_ids: [],
      dimensions: {
        test_verification: {
          result: 'bronze',
          meets_target: true,
          metrics: {},
          composition: [
            {
              product_id: 'aardvark-agent',
              repo: 'canonical/aardvark-agent',
              result: 'bronze',
              metrics: { coverage_pct: { state: 'measured', value: 75 }, latest_build_passing: { state: 'measured', value: false } },
              excluded_from_parent_medal: false,
            },
          ],
        },
      },
    },
    {
      id: 'aardvark-agent',
      product_type: 'charm',
      name: 'Aardvark Agent',
      lifecycle: 'stable',
      target_result: 'silver',
      current_result: 'bronze',
      squad: '',
      is_portfolio_entry: false,
      meets_target: true,
      composed_of: null,
      context_refs: [],
      parent_product_ids: ['aardvark'],
      source: { repo: 'canonical/aardvark-agent', subpath: null },
      dimensions: {
        test_verification: {
          result: 'bronze',
          meets_target: true,
          metrics: { coverage_pct: { state: 'measured', value: 75 }, latest_build_passing: { state: 'measured', value: false } },
          composition: null,
        },
      },
    },
    {
      id: 'discourse-k8s',
      product_type: 'charm',
      name: 'Discourse K8s',
      lifecycle: 'stable',
      target_result: 'silver',
      current_result: 'silver',
      squad: '',
      is_portfolio_entry: false,
      meets_target: true,
      composed_of: null,
      context_refs: [],
      parent_product_ids: ['discourse'],
      source: { repo: 'canonical/discourse-k8s-operator', subpath: null },
      dimensions: {
        test_verification: {
          result: 'silver',
          meets_target: true,
          metrics: { coverage_pct: { state: 'measured', value: 83 }, latest_build_passing: { state: 'measured', value: true } },
          composition: null,
        },
      },
    },
    {
      id: 'landscape',
      product_type: 'root',
      name: 'Landscape',
      lifecycle: 'stable',
      target_result: 'silver',
      current_result: 'bronze',
      squad: 'emea',
      is_portfolio_entry: true,
      meets_target: true,
      composed_of: [{ product_id: 'landscape-server', excluded_from_parent_medal: false }],
      context_refs: [],
      parent_product_ids: [],
      dimensions: {
        test_verification: {
          result: 'bronze',
          meets_target: true,
          metrics: {},
          composition: [
            {
              product_id: 'landscape-server',
              repo: 'canonical/landscape-server',
              result: 'bronze',
              metrics: { coverage_pct: { state: 'measured', value: 75 }, latest_build_passing: { state: 'measured', value: false } },
              excluded_from_parent_medal: false,
            },
          ],
        },
      },
    },
    {
      id: 'landscape-server',
      product_type: 'charm',
      name: 'Landscape Server',
      lifecycle: 'stable',
      target_result: 'silver',
      current_result: 'bronze',
      squad: '',
      is_portfolio_entry: false,
      meets_target: true,
      composed_of: null,
      context_refs: [],
      parent_product_ids: ['landscape'],
      source: { repo: 'canonical/landscape-server', subpath: null },
      dimensions: {
        test_verification: {
          result: 'bronze',
          meets_target: true,
          metrics: { coverage_pct: { state: 'measured', value: 75 }, latest_build_passing: { state: 'measured', value: false } },
          composition: null,
        },
      },
    },
    {
      id: 'zulu-test',
      product_type: 'charm',
      name: 'Zulu Test',
      lifecycle: 'stable',
      target_result: 'bronze',
      current_result: 'bronze',
      squad: '',
      is_portfolio_entry: false,
      meets_target: true,
      composed_of: null,
      context_refs: [],
      parent_product_ids: [],
      source: { repo: 'canonical/zulu-test', subpath: null },
      dimensions: {
        test_verification: {
          result: 'silver',
          meets_target: true,
          metrics: { coverage_pct: { state: 'measured', value: 85 }, latest_build_passing: { state: 'measured', value: true }, has_release_notes: { state: 'measured', value: true } },
          composition: null,
        },
      },
    },
  ],
  dimensions_meta: {
    test_verification: {
      label: 'Test Verification',
      outputs: {
        coverage_pct: {
          label: 'Coverage',
          description: 'Coverage',
          type: 'number',
          range: '0-100',
          ai_assisted: true,
        },
        latest_build_passing: {
          label: 'Latest build passing',
          description: 'Latest build result',
          type: 'boolean',
          range: 'true/false',
          informational: true,
        },
        has_release_notes: {
          label: 'Release notes process',
          description: 'Release notes implemented',
          type: 'boolean',
          range: 'true/false',
        },
      },
      medals: {
        bronze: { criteria: ['coverage_pct >= 70', 'latest_build_passing == true'] },
        silver: { criteria: ['coverage_pct >= 80', 'has_release_notes == true'] },
        gold: { criteria: ['coverage_pct >= 90', 'has_release_notes == true'] },
      },
    },
  },
  framework: { id: 'v0', sequence: 0, label: 'PQF V0', status: 'active', description: 'Current framework revision' },
  contract_digest: 'digest-v0',
  source_revision: 'abc123',
  implementation_fingerprints: {},
  compliance_summary: { total: 3, meeting_target: 3, below_target: 0, insufficient_data: 0 },
}

function wrap(path: string, portfolio = mockPortfolio) {
  const queryClient = new QueryClient()
  vi.mocked(usePortfolio).mockReturnValue({
    data: portfolio,
    isLoading: false,
    isError: false,
    error: null,
  } as ReturnType<typeof usePortfolio>)
  vi.mocked(useFrameworkVersions).mockReturnValue({
    data: mockFrameworkVersions,
    isLoading: false,
    isError: false,
    error: null,
  } as ReturnType<typeof useFrameworkVersions>)

  // Routes are version-scoped (Task 9); tests target the sole active version below.
  window.location.hash = `#/v0${path}`

  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  )
}

describe('MetricDistribution route', () => {
  it('renders a nested root in both contexts without duplicate row identities', async () => {
    const portfolio = structuredClone(mockPortfolio)
    const parent = portfolio.products.find(product => product.id === 'aardvark')!
    parent.composed_of!.push({ product_id: 'discourse', excluded_from_parent_medal: false })
    parent.dimensions.test_verification.composition!.push({
      product_id: 'discourse', repo: null, result: 'bronze', metrics: {},
      excluded_from_parent_medal: false,
    })
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    try {
      wrap('/dimensions/test_verification/metrics/coverage_pct', portfolio)
      expect(await screen.findAllByRole('link', { name: 'Discourse' })).toHaveLength(2)
      expect(errors.mock.calls.some(args => String(args[0]).includes('same key'))).toBe(false)
    } finally {
      errors.mockRestore()
    }
  })

  it('shows values without verbose reasons in the comparison table', async () => {
    const portfolio = structuredClone(mockPortfolio)
    const product = portfolio.products[6]
    portfolio.products = [
      { state: 'measured' as const, value: false, reason: 'terraform/product/versions.tf: provider below 1.0.\nterraform/tests/setup/main.tf: provider below 1.0.' },
      { state: 'measured' as const, value: true, reason: 'All repository modules exclude versions below 1.0.' },
      { state: 'not_applicable' as const, value: null, reason: 'There are no applicable Terraform modules.' },
      { state: 'insufficient_data' as const, value: null, reason: 'The provider version constraint could not be parsed.' },
    ].map((outcome, index) => ({
      ...structuredClone(product), id: `product-${index}`, name: `Product ${index}`,
      parent_product_ids: [],
      dimensions: { test_verification: {
        ...product.dimensions.test_verification,
        metrics: { latest_build_passing: outcome },
      } },
    }))
    wrap('/dimensions/test_verification/metrics/latest_build_passing', portfolio)
    await screen.findByRole('heading', { name: /Latest build passing/i })
    const table = within(screen.getByRole('table'))
    const values = ['false', 'true', 'N/A', 'Insufficient data']
    for (const [index, value] of values.entries()) {
      const row = table.getByRole('link', { name: `Product ${index}` }).closest('tr')!
      expect(row.querySelectorAll('td')[3].textContent).toBe(value)
    }
    for (const product of portfolio.products) {
      const outcome = product.dimensions.test_verification.metrics.latest_build_passing
      expect(table.queryByText(outcome.reason!)).not.toBeInTheDocument()
    }
  })

  it('reports informational measurements without marking them insufficient', async () => {
    wrap('/dimensions/test_verification/metrics/latest_build_passing')
    await screen.findByRole('heading', { name: /Latest build passing/i })
    expect(screen.getByText('Measured', { selector: 'strong' }).parentElement).toHaveTextContent('7')
    expect(screen.getByText('No data', { selector: 'strong' }).parentElement).toHaveTextContent('0')
  })

  it('keeps N/A separate from missing data and excludes it from the distribution denominator', async () => {
    const portfolio = structuredClone(mockPortfolio)
    const product = portfolio.products[6]
    portfolio.products = ['measured', 'na', 'unknown'].map((id, index) => ({
      ...structuredClone(product), id, name: id, parent_product_ids: [],
      dimensions: { test_verification: {
        result: index === 0 ? 'gold' : index === 1 ? 'not_applicable' : 'insufficient_data',
        meets_target: index === 0, composition: null,
        metrics: { coverage_pct: index === 0 ? { state: 'measured', value: 95 } :
          { state: index === 1 ? 'not_applicable' : 'insufficient_data', value: null, reason: index === 1 ? 'Snap product' : 'Report missing' } },
      } },
    }))
    wrap('/dimensions/test_verification/metrics/coverage_pct', portfolio)
    await screen.findByRole('heading', { name: /Coverage/i })
    expect(screen.getByText('N/A', { selector: 'strong' }).parentElement).toHaveTextContent('1 (excluded from distribution)')
    expect(screen.getAllByText('Gold', { selector: 'strong' })[0].parentElement).toHaveTextContent('1')
    expect(screen.getByTitle('Gold: 1')).toHaveStyle({ width: '50%' })
    expect(screen.getAllByRole('cell', { name: 'N/A' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('cell', { name: 'Insufficient data' }).length).toBeGreaterThan(0)
    expect(screen.queryByText('Snap product')).not.toBeInTheDocument()
    expect(screen.queryByText('Report missing')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Show failures only' }))
    expect(screen.queryByRole('link', { name: 'na' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'unknown' })).not.toBeInTheDocument()
  })

  it('compares string adoption and never shows numeric string gaps', async () => {
    const portfolio = structuredClone(mockPortfolio)
    portfolio.dimensions_meta.documentation = {
      label: 'Documentation',
      outputs: { uses_sphinx_stack: { label: 'Sphinx stack', description: 'Documentation stack version', type: 'string', range: 'version' } },
      medals: { gold: { criteria: ['uses_sphinx_stack != ""'] } },
    }
    portfolio.products = ['', '2.3.0'].map((value, index) => ({
      ...structuredClone(portfolio.products[6]), id: `docs-${index}`, name: `Docs ${index}`, target_result: 'gold',
      dimensions: { documentation: { result: index === 0 ? 'below_minimum' : 'gold', meets_target: index !== 0, composition: null,
        metrics: { uses_sphinx_stack: { state: 'measured', value } } } },
    }))
    wrap('/dimensions/documentation/metrics/uses_sphinx_stack', portfolio)
    await screen.findByRole('heading', { name: /Sphinx stack/i })
    expect(screen.getByText('uses_sphinx_stack != ""')).toBeInTheDocument()
    expect(screen.getByText('Not adopted')).toBeInTheDocument()
    expect(screen.getByText('2.3.0')).toBeInTheDocument()
    expect(screen.queryByRole('combobox', { name: /gap class/i })).not.toBeInTheDocument()
    const versionRow = screen.getByRole('link', { name: 'Docs 1' }).closest('tr')!
    expect(versionRow.querySelectorAll('td')[2]).toHaveTextContent('—')
  })

  it('renders the redesigned metric distribution header and table', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    expect(await screen.findByRole('heading', { name: /Coverage \(coverage_pct\)/i })).toBeInTheDocument()
    expect(screen.getByText('coverage_pct ≥ 70')).toBeInTheDocument()
    expect(screen.getByText('coverage_pct ≥ 80')).toBeInTheDocument()
    expect(screen.getByText('coverage_pct ≥ 90')).toBeInTheDocument()
    expect(screen.queryByText('latest_build_passing = true')).not.toBeInTheDocument()
    const headers = screen.getAllByRole('columnheader').map((header) => header.textContent?.trim())
    expect(headers).toEqual(['Product', 'Threshold result', 'Gap to target', 'Value'])
  })

  it('scopes the back-to-dimension link and product links to the selected framework version', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    await screen.findByRole('heading', { name: /Coverage \(coverage_pct\)/i })
    const table = screen.getByRole('table')
    const productLinks = table.querySelectorAll('tbody a')
    productLinks.forEach(link => expect(link.getAttribute('href')).toMatch(/^#\/v0\/products\//))
    const backLink = screen.getByRole('link', { name: /test verification/i })
    expect(backLink).toHaveAttribute('href', '#/v0/dimensions/test_verification')
  })

  it('hides medal criteria wall for informational metrics', async () => {
    wrap('/dimensions/test_verification/metrics/latest_build_passing')
    await screen.findByRole('heading', { name: /Latest build passing/i })
    expect(screen.queryByText('coverage_pct ≥ 70')).not.toBeInTheDocument()
    expect(screen.queryByText('coverage_pct ≥ 80')).not.toBeInTheDocument()
    expect(screen.queryByText('coverage_pct ≥ 90')).not.toBeInTheDocument()
    expect(screen.getByText(/informational metric/i)).toBeInTheDocument()
  })

  it('keeps rows alphabetical by product name', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    await screen.findByRole('heading', { name: /Coverage/i })
    const table = screen.getByRole('table')
    const productLinks = table.querySelectorAll('tbody a')
    expect(Array.from(productLinks).map((link) => link.textContent?.trim())).toEqual([
      'Aardvark',
      'Aardvark Agent',
      'Discourse',
      'Discourse K8s',
      'Landscape',
      'Landscape Server',
      'Zulu Test',
    ])
  })

  it('shows the gap to target and ai-assisted badge for metric rows', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    const leafLink = await screen.findByRole('link', { name: /discourse k8s/i })
    expect(leafLink).toBeInTheDocument()
    expect(screen.getAllByRole('cell', { name: 'Exceeds target' })).toHaveLength(3)
    expect(screen.getByText('✦ AI')).toBeInTheDocument()
  })

  it('filters rows by gap class without depending on the displayed text', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    await screen.findByRole('heading', { name: /Coverage/i })

    const gapClassSelect = screen.getByRole('combobox', { name: /gap class/i })
    fireEvent.change(gapClassSelect, { target: { value: 'below_target' } })

    expect(screen.getAllByRole('cell', { name: 'Below target (+5% to silver)' })).toHaveLength(4)
    expect(screen.queryAllByRole('cell', { name: 'Exceeds target' })).toHaveLength(0)
  })

  it('falls back to composition metrics for root rows when root metric is missing', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    await screen.findByRole('heading', { name: /Coverage/i })
    const valueCells = screen.getAllByRole('cell', { name: '83' })
    expect(valueCells).toHaveLength(2)
  })

  it('does not crash when route transitions from loading to loaded state', async () => {
    const queryClient = new QueryClient()
    window.location.hash = '#/v0/dimensions/test_verification/metrics/coverage_pct'

    vi.mocked(useFrameworkVersions).mockReturnValue({
      data: mockFrameworkVersions,
      isLoading: false,
      isError: false,
      error: null,
    } as ReturnType<typeof useFrameworkVersions>)

    vi.mocked(usePortfolio)
      .mockReturnValueOnce({
        data: undefined,
        isLoading: true,
        isError: false,
        error: null,
      } as ReturnType<typeof usePortfolio>)
      .mockReturnValue({
        data: mockPortfolio,
        isLoading: false,
        isError: false,
        error: null,
      } as ReturnType<typeof usePortfolio>)

    const { rerender } = render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>,
    )

    rerender(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>,
    )

    expect(await screen.findByRole('heading', { name: /Coverage/i })).toBeInTheDocument()
  })

  it('shows N/A for threshold result when metric not in product target tier', async () => {
    wrap('/dimensions/test_verification/metrics/has_release_notes')
    await screen.findByRole('heading', { name: /Release notes/i })
    
    // Zulu Test has bronze target, but has_release_notes is only in silver/gold criteria
    // So it should show N/A in the threshold result column
    const zululink = screen.getByRole('link', { name: /Zulu Test/i })
    expect(zululink).toBeInTheDocument()
    
    // Find the row for Zulu Test
    const zuluRow = zululink.closest('tr')
    const cells = zuluRow?.querySelectorAll('td')
    
    // Second cell (index 1) is the "Threshold result" column
    // It should contain 'N/A' instead of a medal badge
    const thresholdCell = cells?.[1]
    expect(thresholdCell?.textContent).toContain('N/A')
  })

  it('shows actual threshold result when metric is in product target tier', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    await screen.findByRole('heading', { name: /Coverage/i })
    
    // Zulu Test has bronze target and coverage_pct is in bronze criteria
    // So it should show actual result (silver), not N/A
    const zululink = screen.getByRole('link', { name: /Zulu Test/i })
    expect(zululink).toBeInTheDocument()
    
    // Verify that Zulu Test's row doesn't show N/A in the threshold column
    // (when metric is applicable to target tier)
    const zuluRow = zululink.closest('tr')
    const cells = zuluRow?.querySelectorAll('td')
    const thresholdCell = cells?.[1]
    
    // The cell should NOT contain 'N/A' (it should contain a medal badge or result)
    // and should NOT be empty
    expect(thresholdCell?.textContent).not.toContain('N/A')
    expect(thresholdCell?.textContent?.trim().length).toBeGreaterThan(0)
  })

  it('uses canonical terminology in explanatory text about target-contextual metrics', async () => {
    wrap('/dimensions/test_verification/metrics/coverage_pct')
    await screen.findByRole('heading', { name: /Coverage/i })

    // Check that the explanatory text uses target-contextual language
    // It should explain that threshold result is against the dimension rubric for this product's target
    const explanatoryText = screen.getByText(/Threshold result shows how this metric value rates/, { exact: false })
    expect(explanatoryText).toBeInTheDocument()
    
    // The text should mention "dimension's rubric" or similar language to clarify it's rubric-based
    // It should also mention "product's target medal" to show context
    expect(explanatoryText.textContent).toMatch(/target.*medal/i)
  })
})
