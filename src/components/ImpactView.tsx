import React, { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Sprout,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { Language, UpdateItem } from '../types';
import { ASSETS, UI_COPY } from '../data/translations';
import {
  PROJECT_IMPACT_SPLIT,
  STATE_REACH,
  VILLAGES_GROWTH_DATA,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface ImpactViewProps {
  language: Language;
  successStory: UpdateItem;
  onOpenStory: (story: UpdateItem) => void;
}

export const ImpactView: React.FC<ImpactViewProps> = ({
  language,
  successStory,
  onOpenStory,
}) => {
  const copy = UI_COPY[language].impact;
  const [chartMetric, setChartMetric] = useState<'villages' | 'beneficiariesK'>('villages');
  const [selectedStateCode, setSelectedStateCode] = useState<string>(STATE_REACH[0].code);

  const selectedState =
    STATE_REACH.find((s) => s.code === selectedStateCode) ?? STATE_REACH[0];

  const pieData = PROJECT_IMPACT_SPLIT.map((item) => ({
    ...item,
    label: item.name[language],
  }));

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-6 md:pt-10 pb-12 space-y-8">
      {/* Header */}
      <section>
        <h1 className="text-[28px] md:text-[34px] font-bold text-on-surface tracking-tight">
          {copy.title}
        </h1>
        <p className="text-[15px] md:text-[16px] text-on-surface-variant mt-1">
          {copy.subtitle}
        </p>
      </section>

      {/* Key Stats Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-surface-white rounded-2xl p-5 md:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/40 flex flex-col items-center justify-center text-center">
          <Users className="w-7 h-7 text-saffron-vibrant mb-2" strokeWidth={2} />
          <span className="text-[28px] md:text-[36px] font-bold text-primary tabular-nums leading-tight">
            45k+
          </span>
          <span className="text-xs sm:text-sm font-medium text-on-surface-variant mt-1">
            {copy.womenBeneficiaries}
          </span>
        </div>

        <div className="bg-surface-white rounded-2xl p-5 md:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/40 flex flex-col items-center justify-center text-center">
          <GraduationCap className="w-7 h-7 text-secondary mb-2" strokeWidth={2} />
          <span className="text-[28px] md:text-[36px] font-bold text-primary tabular-nums leading-tight">
            120k
          </span>
          <span className="text-xs sm:text-sm font-medium text-on-surface-variant mt-1">
            {copy.studentsTrained}
          </span>
        </div>

        <div className="col-span-2 md:col-span-1 bg-surface-white rounded-2xl p-5 md:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/40 flex flex-col items-center justify-center text-center">
          <Sprout className="w-7 h-7 text-primary mb-2" strokeWidth={2} />
          <span className="text-[28px] md:text-[36px] font-bold text-primary tabular-nums leading-tight">
            15,000+
          </span>
          <span className="text-xs sm:text-sm font-medium text-on-surface-variant mt-1">
            {copy.farmersTrained}
          </span>
        </div>
      </section>

      {/* Charts Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Bar Chart */}
        <div className="lg:col-span-7 bg-surface-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/40">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-[18px] md:text-[20px] font-bold text-on-surface">
              {chartMetric === 'villages'
                ? copy.villagesGrowthTitle
                : copy.beneficiariesGrowthTitle}
            </h2>
            <div className="inline-flex items-center p-1 bg-surface-container-low rounded-lg border border-outline-variant/30">
              <button
                type="button"
                onClick={() => setChartMetric('villages')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  chartMetric === 'villages'
                    ? 'bg-surface-white text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {copy.metricVillages}
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('beneficiariesK')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  chartMetric === 'beneficiariesK'
                    ? 'bg-surface-white text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {copy.metricBeneficiaries}
              </button>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={VILLAGES_GROWTH_DATA}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
                <CartesianGrid vertical={false} stroke="#e3e3d5" />
                <XAxis
                  dataKey="year"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#3e4a3e', fontSize: 12, fontWeight: 500 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#3e4a3e', fontSize: 12 }}
                  tickFormatter={(value: number) =>
                    chartMetric === 'villages'
                      ? value >= 1000
                        ? `${value / 1000}k`
                        : String(value)
                      : `${value}k`
                  }
                />
                <Tooltip
                  cursor={{ fill: 'rgba(0,107,43,0.06)' }}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #becaba',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                    fontSize: '13px',
                  }}
                  formatter={(value: unknown) => {
                    const num = Number(value ?? 0);
                    return chartMetric === 'villages'
                      ? [num.toLocaleString('en-IN'), copy.metricVillages]
                      : [`${num.toLocaleString('en-IN')}k`, copy.metricBeneficiaries];
                  }}
                />
                <Bar
                  dataKey={chartMetric}
                  fill="#006b2b"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={54}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Doughnut Chart */}
        <div className="lg:col-span-5 bg-surface-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/40 flex flex-col">
          <h2 className="text-[18px] md:text-[20px] font-bold text-on-surface mb-4">
            {copy.projectWiseTitle}
          </h2>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 items-center gap-4">
            <div className="sm:col-span-7 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="label"
                    cx="50%"
                    cy="50%"
                    innerRadius="58%"
                    outerRadius="86%"
                    strokeWidth={0}
                    paddingAngle={2}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.key} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      border: '1px solid #becaba',
                      fontSize: '13px',
                    }}
                    formatter={(value: unknown) => [`${Number(value ?? 0)}%`, 'Share']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="sm:col-span-5 space-y-3">
              {pieData.map((entry) => (
                <div
                  key={entry.key}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: entry.color }}
                      aria-hidden="true"
                    />
                    <span className="text-on-surface font-medium">{entry.label}</span>
                  </div>
                  <span className="font-bold text-on-surface tabular-nums">
                    {entry.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* State-wise Reach + Featured Success Story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Map + Interactive State Selector */}
        <div className="lg:col-span-7 bg-surface-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/40 flex flex-col gap-5">
          <div>
            <h2 className="text-[18px] md:text-[20px] font-bold text-on-surface">
              {copy.stateReachTitle}
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">{copy.stateReachSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-6 relative rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/30 aspect-[4/3]">
              <SafeImage
                src={ASSETS.indiaReachMap}
                alt="Choropleth map of India highlighting program reach across states"
                className="w-full h-full object-contain p-2"
              />
              <div className="absolute bottom-3 left-3 bg-surface-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-semibold text-primary border border-outline-variant/40 shadow-sm">
                {copy.indiaOperations}
              </div>
            </div>

            <div className="md:col-span-6 flex flex-col gap-2">
              <div className="flex flex-wrap gap-2 mb-2">
                {STATE_REACH.map((st) => {
                  const active = st.code === selectedState.code;
                  return (
                    <button
                      key={st.code}
                      type="button"
                      onClick={() => setSelectedStateCode(st.code)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
                      }`}
                    >
                      {st.name[language]}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-outline-variant/40 space-y-2.5">
                <div>
                  <h3 className="text-lg font-bold text-on-surface">
                    {selectedState.name[language]}
                  </h3>
                  <p className="text-xs font-medium text-secondary">
                    {selectedState.flagshipProgram[language]}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <p className="text-xl font-bold text-primary tabular-nums">
                      {selectedState.villages.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {copy.metricVillages}
                    </p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-primary tabular-nums">
                      {selectedState.beneficiaries.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {copy.metricBeneficiaries}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-on-surface-variant tabular-nums pt-1">
                  {selectedState.activeProjects} {copy.activeProjectsShort}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Story Card */}
        <div className="lg:col-span-5 bg-surface-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/40 overflow-hidden flex flex-col">
          <div className="relative h-52 lg:h-56 w-full overflow-hidden">
            <SafeImage
              src={successStory.image}
              alt={successStory.title[language]}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-5 text-xs font-semibold text-white">
              {copy.successStoryLabel} · {successStory.region[language]}
            </span>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] font-bold text-on-surface mb-2">
                {successStory.title[language]}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                {successStory.summary[language]}
              </p>
              <p className="text-xs font-semibold text-primary mb-4">
                {successStory.impactHighlight[language]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenStory(successStory)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-container transition-colors cursor-pointer self-start"
            >
              {copy.readFullStory}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
