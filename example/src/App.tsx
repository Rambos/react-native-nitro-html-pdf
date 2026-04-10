import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { generatePdf } from 'react-native-nitro-html-pdf';
import type { PageSize, PdfResult } from 'react-native-nitro-html-pdf';

import {
  buildClinicalReportHtml,
  buildExecutiveSummaryHtml,
  buildSpecSheetHtml,
  getFooterHtml,
  getHeaderHtml,
} from './invoiceTemplate';

type PresetId = 'clinical-report' | 'executive-summary' | 'custom-spec';

type Preset = {
  id: PresetId;
  title: string;
  subtitle: string;
  description: string;
  fileName: string;
  makeHtml: (pageSize: PageSize) => string;
  headerHeight: number;
  footerHeight: number;
  customSize?: { width: number; height: number };
};

const PAGE_SIZES: PageSize[] = ['A4', 'A3', 'A5', 'Letter', 'Legal'];

const PRESETS: Preset[] = [
  {
    id: 'clinical-report',
    title: 'Clinical Report',
    subtitle: 'Multi-page veterinary assessment',
    description:
      'Demonstrates headers, footers, page numbering, tables, tags, trend blocks, and SVG charts in a realistic report layout.',
    fileName: 'clinical-report.pdf',
    makeHtml: buildClinicalReportHtml,
    headerHeight: 106,
    footerHeight: 74,
  },
  {
    id: 'executive-summary',
    title: 'Executive Summary',
    subtitle: 'Compact summary document',
    description:
      'A cleaner one-page briefing with stronger typography and lower chrome for summary-style exports and client handoffs.',
    fileName: 'executive-summary.pdf',
    makeHtml: buildExecutiveSummaryHtml,
    headerHeight: 96,
    footerHeight: 70,
  },
  {
    id: 'custom-spec',
    title: 'Custom Spec Sheet',
    subtitle: 'Custom width and height',
    description:
      'Uses a custom document size instead of preset page sizes to validate the new width and height support on both platforms.',
    fileName: 'device-spec-sheet.pdf',
    makeHtml: buildSpecSheetHtml,
    headerHeight: 84,
    footerHeight: 60,
    customSize: { width: 540, height: 860 },
  },
];

const DEFAULT_PRESET = PRESETS[0]!;

function ResultPanel({
  result,
  onShare,
}: {
  result: PdfResult | null;
  onShare: (filePath: string) => Promise<void>;
}) {
  if (!result) {
    return null;
  }

  return (
    <View style={styles.resultPanel}>
      <Text style={styles.resultEyebrow}>Latest Export</Text>
      <Text style={styles.resultHeadline}>
        {result.success
          ? 'PDF generated successfully'
          : 'PDF generation failed'}
      </Text>
      <Text style={styles.resultPath}>
        {result.filePath || 'No file path returned.'}
      </Text>
      {result.error ? (
        <Text style={styles.resultError}>{result.error}</Text>
      ) : null}
      {result.success && result.filePath ? (
        <Pressable
          style={styles.secondaryButton}
          onPress={() => {
            onShare(result.filePath).catch(() => {});
          }}
        >
          <Text style={styles.secondaryButtonText}>Share Last PDF</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export default function App() {
  const [selectedPageSize, setSelectedPageSize] = useState<PageSize>('A4');
  const [selectedPresetId, setSelectedPresetId] =
    useState<PresetId>('clinical-report');
  const [loadingPresetId, setLoadingPresetId] = useState<PresetId | null>(null);
  const [result, setResult] = useState<PdfResult | null>(null);

  const selectedPreset = useMemo(
    () =>
      PRESETS.find((item) => item.id === selectedPresetId) ?? DEFAULT_PRESET,
    [selectedPresetId]
  );

  const sharePdf = async (filePath: string) => {
    try {
      await Share.share({
        url: `file://${filePath}`,
        title: 'Share generated PDF',
      });
    } catch (error) {
      Alert.alert('Share failed', String(error));
    }
  };

  const runPreset = async (preset: Preset) => {
    setLoadingPresetId(preset.id);
    try {
      const pageSize = preset.customSize ? selectedPageSize : selectedPageSize;
      const html = preset.makeHtml(pageSize);
      const headerTitle = preset.title;
      const footerLabel = preset.customSize
        ? 'Custom size export'
        : `${pageSize} preset`;

      const pdf = await generatePdf({
        html,
        fileName: preset.fileName,
        pageSize,
        width: preset.customSize?.width,
        height: preset.customSize?.height,
        header: getHeaderHtml(headerTitle, preset.subtitle),
        footer: getFooterHtml(footerLabel),
        headerHeight: preset.headerHeight,
        footerHeight: preset.footerHeight,
        showPageNumbers: true,
        pageNumberFormat: 'Page {page} of {total}',
        pageNumberFontSize: 11,
        marginTop: 26,
        marginBottom: 20,
        marginLeft: 28,
        marginRight: 28,
      });

      setResult(pdf);

      if (pdf.success) {
        Alert.alert('Export complete', `${preset.title} is ready to share.`, [
          { text: 'Done' },
          {
            text: 'Share',
            onPress: () => {
              sharePdf(pdf.filePath).catch(() => {});
            },
          },
        ]);
      } else {
        Alert.alert(
          'Export failed',
          pdf.error || 'Unknown PDF generation error.'
        );
      }
    } catch (error) {
      Alert.alert('Export failed', String(error));
    } finally {
      setLoadingPresetId(null);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.hero}>
          <Text style={styles.kicker}>react-native-nitro-html-pdf</Text>
          <Text style={styles.title}>
            Generate polished PDFs directly on device.
          </Text>
          <Text style={styles.description}>
            This example focuses on realistic export presets instead of
            placeholder boilerplate. Use it to validate headers, footers, page
            numbers, page sizes, and custom dimensions before shipping.
          </Text>
        </View>

        <View style={styles.band}>
          <Text style={styles.sectionTitle}>Page Size</Text>
          <View style={styles.chipRow}>
            {PAGE_SIZES.map((size) => {
              const active = size === selectedPageSize;
              return (
                <Pressable
                  key={size}
                  style={[styles.chip, active ? styles.chipActive : null]}
                  onPress={() => setSelectedPageSize(size)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      active ? styles.chipTextActive : null,
                    ]}
                  >
                    {size}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.helperText}>
            The custom spec preset also uses explicit width and height so you
            can validate non-standard document sizes.
          </Text>
        </View>

        <View style={styles.band}>
          <Text style={styles.sectionTitle}>Presets</Text>
          <View style={styles.presetList}>
            {PRESETS.map((preset) => {
              const active = preset.id === selectedPresetId;
              const loading = loadingPresetId === preset.id;
              return (
                <View
                  key={preset.id}
                  style={[
                    styles.presetCard,
                    active ? styles.presetCardActive : null,
                  ]}
                >
                  <Pressable onPress={() => setSelectedPresetId(preset.id)}>
                    <Text style={styles.presetTitle}>{preset.title}</Text>
                    <Text style={styles.presetSubtitle}>{preset.subtitle}</Text>
                    <Text style={styles.presetDescription}>
                      {preset.description}
                    </Text>
                  </Pressable>
                  <View style={styles.presetFooter}>
                    <Text style={styles.presetMeta}>
                      {preset.customSize
                        ? `${preset.customSize.width} × ${preset.customSize.height} pt`
                        : `${selectedPageSize} with dynamic pagination`}
                    </Text>
                    <Pressable
                      style={[
                        styles.primaryButton,
                        loading ? styles.primaryButtonDisabled : null,
                      ]}
                      disabled={loadingPresetId !== null}
                      onPress={() => {
                        runPreset(preset).catch(() => {});
                      }}
                    >
                      {loading ? (
                        <ActivityIndicator color="#fff" />
                      ) : (
                        <Text style={styles.primaryButtonText}>
                          Generate PDF
                        </Text>
                      )}
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.band}>
          <Text style={styles.sectionTitle}>Selected Preset</Text>
          <View style={styles.featureList}>
            <Text style={styles.featureTitle}>{selectedPreset.title}</Text>
            <Text style={styles.featureBody}>{selectedPreset.description}</Text>
            <Text style={styles.featureMeta}>
              Header height: {selectedPreset.headerHeight}px
            </Text>
            <Text style={styles.featureMeta}>
              Footer height: {selectedPreset.footerHeight}px
            </Text>
            <Text style={styles.featureMeta}>
              Output:{' '}
              {selectedPreset.customSize
                ? 'custom document size'
                : `${selectedPageSize} page preset`}
            </Text>
          </View>
        </View>

        <ResultPanel result={result} onShare={sharePdf} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F0E8',
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 40,
    rowGap: 16,
  },
  hero: {
    backgroundColor: '#121212',
    borderRadius: 8,
    padding: 20,
    rowGap: 10,
  },
  kicker: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: '#FFB400',
  },
  title: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#D8D1C5',
  },
  band: {
    backgroundColor: '#FFFDF8',
    borderRadius: 8,
    padding: 16,
    rowGap: 12,
    borderWidth: 1,
    borderColor: '#E5DAC7',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#202020',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: '#D7C8AF',
    backgroundColor: '#F6EFE2',
  },
  chipActive: {
    backgroundColor: '#1F6B5E',
    borderColor: '#1F6B5E',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#463A2A',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  helperText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6D6458',
  },
  presetList: {
    rowGap: 12,
  },
  presetCard: {
    borderRadius: 8,
    padding: 16,
    backgroundColor: '#FBF6EC',
    borderWidth: 1,
    borderColor: '#E6D8BE',
    rowGap: 14,
  },
  presetCardActive: {
    backgroundColor: '#FFF4D7',
    borderColor: '#D9A11B',
  },
  presetTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#181818',
  },
  presetSubtitle: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '600',
    color: '#8A5A00',
  },
  presetDescription: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
    color: '#4F473B',
  },
  presetFooter: {
    rowGap: 10,
  },
  presetMeta: {
    fontSize: 12,
    color: '#6A6258',
  },
  primaryButton: {
    minHeight: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D04D1F',
    paddingHorizontal: 16,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  featureList: {
    rowGap: 8,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#181818',
  },
  featureBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#534B40',
  },
  featureMeta: {
    fontSize: 13,
    color: '#6D6458',
  },
  resultPanel: {
    borderRadius: 8,
    padding: 16,
    backgroundColor: '#0F2A26',
    rowGap: 10,
  },
  resultEyebrow: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#76C7B8',
  },
  resultHeadline: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  resultPath: {
    fontSize: 13,
    lineHeight: 18,
    color: '#C7E7E1',
  },
  resultError: {
    fontSize: 13,
    lineHeight: 18,
    color: '#FFBCAB',
  },
  secondaryButton: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#76C7B8',
    paddingHorizontal: 14,
  },
  secondaryButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E7FFFA',
  },
});
