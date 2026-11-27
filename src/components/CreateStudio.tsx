import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ChevronDown, ChevronUp, Mic, MicOff, Upload, Wand2 } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type {
  ComplexityLevel,
  Edition,
  JavaLoader,
  Language,
  MinecraftVersionSpec,
  OutputType,
  UserSession,
} from '../types';
import { VersionPicker } from './VersionPicker';

export interface CreateFormValues {
  prompt: string;
  edition: Edition;
  version: string;
  outputType: OutputType;
  loader: JavaLoader;
  complexity: ComplexityLevel;
  customName: string;
  customIconDataUrl?: string;
}

interface CreateStudioProps {
  t: Translations;
  language: Language;
  session: UserSession;
  versions: MinecraftVersionSpec[];
  versionsLoading: boolean;
  initialValues: CreateFormValues;
  onSubmit: (values: CreateFormValues) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function CreateStudio({
  t,
  language,
  session,
  versions,
  versionsLoading,
  initialValues,
  onSubmit,
}: CreateStudioProps) {
  const [prompt, setPrompt] = useState(initialValues.prompt);
  const [edition, setEdition] = useState<Edition>(initialValues.edition);
  const [version, setVersion] = useState(() => {
    const saved =
      localStorage.getItem(`modcraft_last_ver_${initialValues.edition}`) ||
      localStorage.getItem(`mineforge_last_ver_${initialValues.edition}`);
    return saved || initialValues.version;
  });
  const [outputType, setOutputType] = useState<OutputType>(initialValues.outputType);
  const [loader, setLoader] = useState<JavaLoader>(initialValues.loader);
  const [complexity, setComplexity] = useState<ComplexityLevel>(initialValues.complexity);
  const [customName, setCustomName] = useState(initialValues.customName);
  const [customIconDataUrl, setCustomIconDataUrl] = useState<string | undefined>(
    initialValues.customIconDataUrl
  );
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    setPrompt(initialValues.prompt);
    setEdition(initialValues.edition);
    setVersion(initialValues.version);
    setOutputType(initialValues.outputType);
    setLoader(initialValues.loader);
    setComplexity(initialValues.complexity);
    setCustomName(initialValues.customName);
  }, [initialValues]);

  // Persist last used version per edition
  const handleSelectVersion = (verId: string) => {
    setVersion(verId);
    localStorage.setItem(`modcraft_last_ver_${edition}`, verId);
  };

  const filteredByEdition = versions.filter((v) => v.edition === edition);
  const selectedSpec = filteredByEdition.find((v) => v.id === version);

  useEffect(() => {
    if (filteredByEdition.length > 0 && !selectedSpec) {
      const remembered =
        localStorage.getItem(`modcraft_last_ver_${edition}`) ||
        localStorage.getItem(`mineforge_last_ver_${edition}`);
      const validRemembered = filteredByEdition.find((v) => v.id === remembered);
      const fallback =
        validRemembered ||
        filteredByEdition.find((v) => v.isLatest) ||
        filteredByEdition[0];
      if (fallback) setVersion(fallback.id);
    }
  }, [edition, filteredByEdition, selectedSpec]);

  const availableOutputTypes: OutputType[] =
    edition === 'bedrock'
      ? ['addon', 'resourcepack', 'shader', 'modpack']
      : ['datapack', 'mod', 'resourcepack', 'shader', 'modpack'];

  const handleEditionChange = (nextEdition: Edition) => {
    setEdition(nextEdition);
    if (nextEdition === 'bedrock' && (outputType === 'datapack' || outputType === 'mod')) {
      setOutputType('addon');
    } else if (nextEdition === 'java' && outputType === 'addon') {
      setOutputType('datapack');
    }
    const remembered =
      localStorage.getItem(`modcraft_last_ver_${nextEdition}`) ||
      localStorage.getItem(`mineforge_last_ver_${nextEdition}`);
    const nextList = versions.filter((v) => v.edition === nextEdition);
    const matched = nextList.find((v) => v.id === remembered) ?? nextList.find((v) => v.isLatest) ?? nextList[0];
    if (matched) setVersion(matched.id);
  };

  const handleSelectBestMatch = async () => {
    try {
      const params = new URLSearchParams({
        edition,
        outputType,
        loader,
      });
      const res = await fetch(`/api/versions/recommend?${params.toString()}`);
      const data = await res.json();
      if (data?.recommended?.id) {
        handleSelectVersion(data.recommended.id);
      }
    } catch {
      const fallback = filteredByEdition.find((v) => v.isLatest) ?? filteredByEdition[0];
      if (fallback) handleSelectVersion(fallback.id);
    }
  };

  const toggleVoiceInput = () => {
    setVoiceMessage(null);
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceMessage(t.create.voiceUnsupported);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = language === 'ar' ? 'ar-SA' : language === 'fr' ? 'fr-FR' : 'en-US';
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setPrompt((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const handleIconUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomIconDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const quotaBlocked =
    session.plan === 'free' && session.dailyUsed >= session.dailyLimit;
  const archivedBlocked = selectedSpec?.supportTier === 'archived';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (quotaBlocked || archivedBlocked || prompt.trim().length < 4) return;
    onSubmit({
      prompt: prompt.trim(),
      edition,
      version,
      outputType,
      loader,
      complexity,
      customName: customName.trim(),
      customIconDataUrl,
    });
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="font-pixel text-xl sm:text-2xl text-stone-900 dark:text-stone-100">
          {t.create.title}
        </h1>
        <p className="mt-1.5 text-sm text-stone-500 dark:text-stone-400">
          {t.create.subtitle}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8"
      >
        {/* Idea Prompt + Voice */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label className="text-sm font-semibold text-stone-800 dark:text-stone-200">
              {t.create.ideaLabel}
            </label>
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                listening
                  ? 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400'
                  : 'border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
              <span>{listening ? t.create.voiceStop : t.create.voiceStart}</span>
            </button>
          </div>
          <textarea
            required
            rows={4}
            minLength={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t.create.ideaPlaceholder}
            className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 p-3.5 text-sm leading-relaxed text-stone-900 dark:text-stone-100 focus:border-emerald-500 focus:outline-none"
          />
          {voiceMessage && (
            <p className="mt-1.5 text-xs text-amber-600 dark:text-amber-400">{voiceMessage}</p>
          )}
        </div>

        {/* Edition & Output Type */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-stone-800 dark:text-stone-200 mb-2">
              {t.create.editionLabel}
            </label>
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-100 dark:bg-stone-950 p-1 border border-stone-200 dark:border-stone-800 max-w-md">
              {(['bedrock', 'java'] as Edition[]).map((ed) => (
                <button
                  key={ed}
                  type="button"
                  onClick={() => handleEditionChange(ed)}
                  className={`rounded-md py-2 px-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    edition === ed
                      ? 'bg-white dark:bg-stone-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                  }`}
                >
                  {ed === 'bedrock' ? t.create.bedrock : t.create.java}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-800 dark:text-stone-200 mb-2">
              {t.create.outputTypeLabel}
            </label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {availableOutputTypes.map((typeKey) => {
                const selected = outputType === typeKey;
                return (
                  <button
                    key={typeKey}
                    type="button"
                    onClick={() => setOutputType(typeKey)}
                    className={`rounded-lg border p-3.5 text-start transition-colors cursor-pointer ${
                      selected
                        ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                        : 'border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/60 hover:border-stone-300 dark:hover:border-stone-700'
                    }`}
                  >
                    <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      {t.create.types[typeKey]}
                    </div>
                    <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      {t.create.typeDescs[typeKey]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Java Loader Selector (placed before Version Picker so loader filters versions automatically!) */}
          {edition === 'java' && (outputType === 'mod' || outputType === 'modpack') && (
            <div>
              <label className="block text-sm font-semibold text-stone-800 dark:text-stone-200 mb-2">
                {t.create.loaderLabel}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['fabric', 'forge', 'neoforge', 'quilt'] as JavaLoader[]).map((ld) => (
                  <button
                    key={ld}
                    type="button"
                    onClick={() => setLoader(ld)}
                    className={`rounded-lg border py-2 px-3 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      loader === ld
                        ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                        : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300 hover:border-stone-300 dark:hover:border-stone-700'
                    }`}
                  >
                    {ld === 'neoforge' ? 'NeoForge' : ld}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Dynamic Searchable Version Picker + Compatibility Matrix */}
          <VersionPicker
            t={t}
            edition={edition}
            outputType={outputType}
            loader={loader}
            versions={versions}
            loading={versionsLoading}
            selectedVersionId={version}
            onSelect={handleSelectVersion}
            onSelectBestMatch={handleSelectBestMatch}
          />

          {edition === 'java' && outputType === 'mod' && complexity === 'simple' && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/25 p-3 text-xs text-amber-800 dark:text-amber-300">
              <span>{t.create.javaSimpleTip}</span>
              <button
                type="button"
                onClick={() => setOutputType('datapack')}
                className="font-semibold underline cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.create.switchToDatapack}
              </button>
            </div>
          )}

          {edition === 'bedrock' && outputType === 'shader' && (
            <div className="rounded-lg border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/25 p-3 text-xs text-amber-800 dark:text-amber-300">
              {t.create.bedrockShaderTip}
            </div>
          )}
        </div>

        {/* Advanced Options Accordion */}
        <div className="border-t border-stone-200 dark:border-stone-800 pt-4">
          <button
            type="button"
            onClick={() => setAdvancedOpen((prev) => !prev)}
            className="flex w-full items-center justify-between text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
          >
            <span>{t.create.advancedToggle}</span>
            {advancedOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {advancedOpen && (
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                  {t.create.complexityLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['simple', 'standard', 'advanced'] as ComplexityLevel[]).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setComplexity(lv)}
                      className={`rounded-lg border py-2 px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        complexity === lv
                          ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                          : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {t.create.complexities[lv]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                    {t.create.modNameLabel}
                  </label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={t.create.modNamePlaceholder}
                    className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 px-3 py-2 text-sm text-stone-900 dark:text-stone-100 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                    {t.create.iconLabel}
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 hover:bg-stone-100 dark:hover:bg-stone-800 px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 cursor-pointer">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{t.create.iconUpload}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg"
                        onChange={handleIconUpload}
                        className="sr-only"
                      />
                    </label>
                    {customIconDataUrl ? (
                      <div className="flex items-center gap-2">
                        <img
                          src={customIconDataUrl}
                          alt="Custom icon"
                          className="h-8 w-8 rounded border border-stone-300 dark:border-stone-700 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setCustomIconDataUrl(undefined)}
                          className="text-xs text-stone-500 hover:text-red-500 cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-stone-500 dark:text-stone-400">
                        {t.create.iconAuto}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {quotaBlocked && (
          <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400">
            {t.create.quotaReached}
          </div>
        )}

        {archivedBlocked && (
          <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400">
            {t.create.archivedBlocked}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={quotaBlocked || archivedBlocked || prompt.trim().length < 4}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:text-stone-950 px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <Wand2 className="h-4 w-4" />
            <span>{t.create.generateBtn}</span>
          </button>
        </div>
      </form>
    </main>
  );
}
