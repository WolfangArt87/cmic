"use client";

import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Building2,
  TrendingUp,
  Users,
  FileText,
  Lock,
  Unlock,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
  Download,
  Eye,
  Menu,
  X,
  ChevronRight,
  BarChart3,
  Shield,
  LogIn,
  LogOut,
  Building,
  Briefcase,
} from "lucide-react";

// ==================== MOCK DATA ====================
const mockData = {
  kpis: {
    totalInversion: 4_850_000_000,
    totalContratos: 187,
    empresasLocales: 68.5,
    obrasSuspendidas: 12,
    obrasRetrasadas: 23,
  },
  participacionEmpresas: [
    { name: "PyMES Poblanas", value: 68.5, count: 128, color: "#1e3a8a" },
    { name: "Empresas Foráneas", value: 24.3, count: 45, color: "#3b82f6" },
    { name: "Empresas Extranjeras", value: 7.2, count: 14, color: "#93c5fd" },
  ],
  inversionMunicipio: [
    { municipio: "Puebla Capital", inversion: 1850, proyectos: 45 },
    { municipio: "Tehuacán", inversion: 720, proyectos: 28 },
    { municipio: "San Andrés Cholula", inversion: 580, proyectos: 22 },
    { municipio: "Atlixco", inversion: 450, proyectos: 18 },
    { municipio: "San Pedro Cholula", inversion: 380, proyectos: 15 },
    { municipio: "Amozoc", inversion: 320, proyectos: 14 },
    { municipio: "Cuautlancingo", inversion: 290, proyectos: 12 },
    { municipio: "Izúcar de Matamoros", inversion: 260, proyectos: 11 },
  ],
  contratos: [
    {
      id: "CMIC-PUE-2025-001",
      municipio: "Puebla Capital",
      empresa: "Constructora Ángeles Poblanos S.A.",
      monto: 185_000_000,
      estado: "en_tiempo",
      tipo: "local",
      descripcion: "Rehabilitación del Boulevard 5 de Mayo",
    },
    {
      id: "CMIC-PUE-2025-002",
      municipio: "Tehuacán",
      empresa: "Grupo Constructor del Sureste",
      monto: 92_500_000,
      estado: "en_tiempo",
      tipo: "local",
      descripcion: "Construcción de hospital regional",
    },
    {
      id: "CMIC-PUE-2025-003",
      municipio: "San Andrés Cholula",
      empresa: "CICSA México",
      monto: 245_000_000,
      estado: "retrasado",
      tipo: "foranea",
      descripcion: "Ampliación de la autopista Atlixcáyotl",
    },
    {
      id: "CMIC-PUE-2025-004",
      municipio: "Atlixco",
      empresa: "Infraestructura Poblana S.A. de C.V.",
      monto: 67_800_000,
      estado: "en_tiempo",
      tipo: "local",
      descripcion: "Modernización del sistema de agua potable",
    },
    {
      id: "CMIC-PUE-2025-005",
      municipio: "Puebla Capital",
      empresa: "Constructora OHL México",
      monto: 320_000_000,
      estado: "suspendido",
      tipo: "extranjera",
      descripcion: "Construcción de paso a desnivel Diagonal Defensores",
    },
    {
      id: "CMIC-PUE-2025-006",
      municipio: "San Pedro Cholula",
      empresa: "Pavimentos y Construcciones Cholultecas",
      monto: 45_200_000,
      estado: "en_tiempo",
      tipo: "local",
      descripcion: "Rehabilitación de calles del centro histórico",
    },
    {
      id: "CMIC-PUE-2025-007",
      municipio: "Amozoc",
      empresa: "Desarrollo Urbano Integral",
      monto: 78_500_000,
      estado: "retrasado",
      tipo: "local",
      descripcion: "Construcción de mercado municipal",
    },
    {
      id: "CMIC-PUE-2025-008",
      municipio: "Cuautlancingo",
      empresa: "ICA Constructora",
      monto: 156_000_000,
      estado: "en_tiempo",
      tipo: "foranea",
      descripcion: "Vialidad de acceso al aeropuerto",
    },
  ],
  proyectosMapa: [
    { id: 1, nombre: "Puebla Capital", x: 55, y: 45, estado: "en_tiempo", proyectos: 45 },
    { id: 2, nombre: "Tehuacán", x: 75, y: 70, estado: "en_tiempo", proyectos: 28 },
    { id: 3, nombre: "San Andrés Cholula", x: 50, y: 48, estado: "retrasado", proyectos: 22 },
    { id: 4, nombre: "Atlixco", x: 40, y: 55, estado: "en_tiempo", proyectos: 18 },
    { id: 5, nombre: "San Pedro Cholula", x: 48, y: 46, estado: "en_tiempo", proyectos: 15 },
    { id: 6, nombre: "Amozoc", x: 60, y: 43, estado: "retrasado", proyectos: 14 },
    { id: 7, nombre: "Cuautlancingo", x: 52, y: 42, estado: "en_tiempo", proyectos: 12 },
    { id: 8, nombre: "Izúcar de Matamoros", x: 35, y: 75, estado: "en_tiempo", proyectos: 11 },
    { id: 9, nombre: "Zacatlán", x: 45, y: 20, estado: "suspendido", proyectos: 8 },
    { id: 10, nombre: "Huauchinango", x: 35, y: 15, estado: "en_tiempo", proyectos: 7 },
    { id: 11, nombre: "Tecamachalco", x: 70, y: 55, estado: "retrasado", proyectos: 6 },
    { id: 12, nombre: "Acatzingo", x: 65, y: 50, estado: "en_tiempo", proyectos: 5 },
  ],
  informes: [
    { id: 1, titulo: "Informe Ejecutivo Enero 2026", fecha: "2026-01-15", tipo: "ejecutivo" },
    { id: 2, titulo: "Análisis Trimestral Q4 2025", fecha: "2026-01-05", tipo: "trimestral" },
    { id: 3, titulo: "Informe Ejecutivo Diciembre 2025", fecha: "2025-12-15", tipo: "ejecutivo" },
    { id: 4, titulo: "Informe Ejecutivo Noviembre 2025", fecha: "2025-11-15", tipo: "ejecutivo" },
    { id: 5, titulo: "Informe Ejecutivo Octubre 2025", fecha: "2025-10-15", tipo: "ejecutivo" },
    { id: 6, titulo: "Análisis Trimestral Q3 2025", fecha: "2025-10-05", tipo: "trimestral" },
  ],
};

// ==================== UTILITY FUNCTIONS ====================
const formatCurrency = (value: number): string => {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B MXN`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M MXN`;
  }
  return `$${value.toLocaleString("es-MX")} MXN`;
};

const getStatusConfig = (estado: string) => {
  switch (estado) {
    case "en_tiempo":
      return {
        label: "En Tiempo",
        color: "bg-green-100 text-green-800 border-green-200",
        icon: CheckCircle2,
        dotColor: "bg-green-500",
      };
    case "retrasado":
      return {
        label: "Retrasado",
        color: "bg-yellow-100 text-yellow-800 border-yellow-200",
        icon: Clock,
        dotColor: "bg-yellow-500",
      };
    case "suspendido":
      return {
        label: "Suspendido",
        color: "bg-red-100 text-red-800 border-red-200",
        icon: XCircle,
        dotColor: "bg-red-500",
      };
    default:
      return {
        label: "Desconocido",
        color: "bg-gray-100 text-gray-800 border-gray-200",
        icon: AlertTriangle,
        dotColor: "bg-gray-500",
      };
  }
};

// ==================== COMPONENTS ====================

// Header Component
function Header({
  isLoggedIn,
  setIsLoggedIn,
  setShowLoginModal,
}: {
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  setShowLoginModal: (v: boolean) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-lg flex items-center justify-center shadow-md">
              <Building2 className="w-6 h-6 lg:w-8 lg:h-8 text-blue-900" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg lg:text-xl font-bold tracking-tight">CMIC Puebla</h1>
              <p className="text-xs lg:text-sm text-blue-200">Observatorio de Obras Públicas</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <a href="#dashboard" className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </a>
            <a href="#mapa" className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Mapa
            </a>
            <a href="#contratos" className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Contratos
            </a>
            <a href="#hemeroteca" className="text-sm font-medium hover:text-blue-200 transition-colors flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Hemeroteca
            </a>
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 bg-blue-800/50 px-3 py-1.5 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Socio CMIC</span>
                </div>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Cerrar Sesión</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-2 bg-white text-blue-900 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors text-sm font-semibold shadow-md"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Acceso Socios</span>
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-blue-700">
            <nav className="flex flex-col gap-2">
              <a href="#dashboard" className="text-sm font-medium hover:bg-white/10 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Dashboard
              </a>
              <a href="#mapa" className="text-sm font-medium hover:bg-white/10 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Mapa
              </a>
              <a href="#contratos" className="text-sm font-medium hover:bg-white/10 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Contratos
              </a>
              <a href="#hemeroteca" className="text-sm font-medium hover:bg-white/10 px-3 py-2 rounded-lg transition-colors flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Hemeroteca
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// KPI Card Component
function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = "blue",
}: {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ElementType;
  trend?: { value: number; label: string };
  color?: "blue" | "green" | "red" | "yellow";
}) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    green: "bg-green-50 text-green-600 border-green-100",
    red: "bg-red-50 text-red-600 border-red-100",
    yellow: "bg-yellow-50 text-yellow-600 border-yellow-100",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <p className="text-2xl lg:text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className={`w-4 h-4 ${trend.value >= 0 ? "text-green-500" : "text-red-500"}`} />
              <span className={`text-sm font-medium ${trend.value >= 0 ? "text-green-600" : "text-red-600"}`}>
                {trend.value >= 0 ? "+" : ""}
                {trend.value}%
              </span>
              <span className="text-sm text-gray-500">{trend.label}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl border ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

// Pie Chart Component (Participación de Empresas)
function ParticipacionChart() {
  const RADIAN = Math.PI / 180;

  const renderCustomizedLabel = (props: {
    cx?: number;
    cy?: number;
    midAngle?: number;
    innerRadius?: number;
    outerRadius?: number;
    percent?: number;
  }) => {
    const cx = props.cx ?? 0;
    const cy = props.cy ?? 0;
    const midAngle = props.midAngle ?? 0;
    const innerRadius = props.innerRadius ?? 0;
    const outerRadius = props.outerRadius ?? 0;
    const percent = props.percent ?? 0;

    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="text-sm font-semibold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Participación de Empresas</h3>
          <p className="text-sm text-gray-500">Por origen de empresa constructora</p>
        </div>
        <div className="p-2 bg-blue-50 rounded-lg">
          <Building className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={mockData.participacionEmpresas}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              stroke="#fff"
              strokeWidth={3}
            >
              {mockData.participacionEmpresas.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`${value}%`, "Participación"]}
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-4 space-y-2">
        {mockData.participacionEmpresas.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
              <span className="text-sm text-gray-600">{item.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-900">{item.value}%</span>
              <span className="text-xs text-gray-500">({item.count} contratos)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Bar Chart Component (Inversión por Municipio)
function InversionMunicipioChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Inversión por Municipio</h3>
          <p className="text-sm text-gray-500">Top 8 municipios (millones MXN)</p>
        </div>
        <div className="p-2 bg-green-50 rounded-lg">
          <TrendingUp className="w-5 h-5 text-green-600" />
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={mockData.inversionMunicipio}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              type="number"
              tick={{ fontSize: 12, fill: "#64748b" }}
              tickFormatter={(value) => `$${value}M`}
            />
            <YAxis
              type="category"
              dataKey="municipio"
              tick={{ fontSize: 11, fill: "#374151" }}
              width={75}
            />
            <Tooltip
              formatter={(value) => [`$${value}M MXN`, "Inversión"]}
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            <Bar
              dataKey="inversion"
              fill="#1e3a8a"
              radius={[0, 4, 4, 0]}
              className="hover:opacity-80 transition-opacity"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// Puebla Map Component
function PueblaMap() {
  const [hoveredProject, setHoveredProject] = useState<typeof mockData.proyectosMapa[0] | null>(null);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Mapa de Obras Públicas</h3>
          <p className="text-sm text-gray-500">Estado de Puebla - Distribución geográfica</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-600">En tiempo</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-600">Retrasado</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-600">Suspendido</span>
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Simplified Puebla Map SVG */}
        <svg viewBox="0 0 100 100" className="w-full h-80 lg:h-96">
          {/* Map Background - Simplified Puebla shape */}
          <defs>
            <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Puebla state outline (simplified polygon) */}
          <path
            d="M 20 10 L 45 5 L 70 8 L 85 20 L 90 40 L 88 60 L 80 75 L 70 85 L 50 90 L 30 85 L 15 70 L 10 50 L 12 30 L 20 10 Z"
            fill="url(#mapGradient)"
            stroke="#60a5fa"
            strokeWidth="0.8"
            filter="url(#shadow)"
          />

          {/* Grid lines for visual reference */}
          <g stroke="#94a3b8" strokeWidth="0.1" opacity="0.3">
            {[20, 40, 60, 80].map((x) => (
              <line key={`v-${x}`} x1={x} y1="5" x2={x} y2="95" />
            ))}
            {[20, 40, 60, 80].map((y) => (
              <line key={`h-${y}`} x1="5" y1={y} x2="95" y2={y} />
            ))}
          </g>

          {/* Project pins */}
          {mockData.proyectosMapa.map((proyecto) => {
            const status = getStatusConfig(proyecto.estado);
            const isHovered = hoveredProject?.id === proyecto.id;

            return (
              <g
                key={proyecto.id}
                transform={`translate(${proyecto.x}, ${proyecto.y})`}
                onMouseEnter={() => setHoveredProject(proyecto)}
                onMouseLeave={() => setHoveredProject(null)}
                className="cursor-pointer"
              >
                {/* Pulse effect for hovered */}
                {isHovered && (
                  <circle
                    cx="0"
                    cy="0"
                    r="6"
                    className={`${status.dotColor} animate-ping opacity-30`}
                    fill="currentColor"
                  />
                )}
                {/* Main pin */}
                <circle
                  cx="0"
                  cy="0"
                  r={isHovered ? "4" : "3"}
                  className={`${status.dotColor} transition-all duration-200`}
                  fill="currentColor"
                  stroke="white"
                  strokeWidth="1"
                />
                {/* Project count */}
                {isHovered && (
                  <text
                    x="0"
                    y="-8"
                    textAnchor="middle"
                    className="text-[3px] font-semibold fill-gray-700"
                  >
                    {proyecto.nombre}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Hover tooltip */}
        {hoveredProject && (
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 min-w-48">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-gray-900">{hoveredProject.nombre}</h4>
              <span
                className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                  getStatusConfig(hoveredProject.estado).color
                }`}
              >
                {getStatusConfig(hoveredProject.estado).label}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Building2 className="w-4 h-4" />
              <span>{hoveredProject.proyectos} proyectos activos</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Contract Status Badge Component
function StatusBadge({ estado }: { estado: string }) {
  const config = getStatusConfig(estado);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${config.color}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
}

// Contracts Table Component
function ContractsTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Contratos Recientes</h3>
            <p className="text-sm text-gray-500">Últimos contratos monitoreados</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {mockData.contratos.length} registros
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                ID Contrato
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Municipio
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Empresa
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Monto
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {mockData.contratos.map((contrato) => (
              <tr
                key={contrato.id}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-blue-600">{contrato.id}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-900">{contrato.municipio}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900 truncate max-w-xs">
                      {contrato.empresa}
                    </p>
                    <p className="text-xs text-gray-500 truncate max-w-xs">
                      {contrato.descripcion}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-semibold text-gray-900">
                    {formatCurrency(contrato.monto)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge estado={contrato.estado} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
          Ver todos los contratos
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Hemeroteca Component
function Hemeroteca({
  isLoggedIn,
  setShowLoginModal,
}: {
  isLoggedIn: boolean;
  setShowLoginModal: (v: boolean) => void;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Hemeroteca de Informes</h3>
            <p className="text-sm text-gray-500">Reportes ejecutivos y análisis trimestrales</p>
          </div>
          {isLoggedIn ? (
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
              <Unlock className="w-4 h-4" />
              <span className="text-sm font-medium">Acceso Completo</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-full">
              <Lock className="w-4 h-4" />
              <span className="text-sm font-medium">Solo Socios</span>
            </div>
          )}
        </div>
      </div>

      <div className="relative">
        {/* Blur overlay for non-members */}
        {!isLoggedIn && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Contenido Exclusivo</h4>
              <p className="text-sm text-gray-600 mb-4 max-w-sm">
                Los informes ejecutivos están disponibles únicamente para socios CMIC Puebla.
              </p>
              <button
                onClick={() => setShowLoginModal(true)}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
              >
                <LogIn className="w-5 h-5" />
                Iniciar Sesión como Socio
              </button>
            </div>
          </div>
        )}

        <div className="divide-y divide-gray-100">
          {mockData.informes.map((informe) => (
            <div
              key={informe.id}
              className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    informe.tipo === "trimestral" ? "bg-purple-100" : "bg-blue-100"
                  }`}
                >
                  <FileText
                    className={`w-6 h-6 ${
                      informe.tipo === "trimestral" ? "text-purple-600" : "text-blue-600"
                    }`}
                  />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">{informe.titulo}</h4>
                  <p className="text-xs text-gray-500">
                    {new Date(informe.fecha).toLocaleDateString("es-MX", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isLoggedIn
                      ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                  disabled={!isLoggedIn}
                >
                  <Eye className="w-4 h-4" />
                  Ver
                </button>
                <button
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isLoggedIn
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-blue-300 text-white cursor-not-allowed"
                  }`}
                  disabled={!isLoggedIn}
                >
                  <Download className="w-4 h-4" />
                  Descargar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Login Modal Component
function LoginModal({
  isOpen,
  onClose,
  onLogin,
}: {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-6 py-8 text-white text-center">
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Building2 className="w-10 h-10 text-blue-900" />
          </div>
          <h2 className="text-2xl font-bold">Acceso Premium</h2>
          <p className="text-blue-200 mt-2">Portal de Socios CMIC Puebla</p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Informes Ejecutivos</h4>
                <p className="text-sm text-gray-600">Acceso a reportes mensuales y trimestrales</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Datos Detallados</h4>
                <p className="text-sm text-gray-600">Información completa de todos los contratos</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Alertas Tempranas</h4>
                <p className="text-sm text-gray-600">Notificaciones sobre obras suspendidas</p>
              </div>
            </div>
          </div>

          {/* Demo login button */}
          <button
            onClick={() => {
              onLogin();
              onClose();
            }}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <Briefcase className="w-5 h-5" />
            Simular Acceso como Socio CMIC
          </button>

          <p className="text-xs text-center text-gray-500 mt-4">
            Demo: Click para simular el acceso de un socio afiliado
          </p>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

// Alert Banner Component
function AlertBanner() {
  const suspendidos = mockData.kpis.obrasSuspendidas;
  const retrasados = mockData.kpis.obrasRetrasadas;

  return (
    <div className="bg-gradient-to-r from-red-50 to-yellow-50 border border-red-200 rounded-xl p-4 mb-6">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-red-100 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">Alerta de Monitoreo</h4>
          <p className="text-sm text-gray-600">
            Se han detectado{" "}
            <span className="font-semibold text-red-600">{suspendidos} obras suspendidas</span> y{" "}
            <span className="font-semibold text-yellow-600">{retrasados} obras con retraso</span> en
            el último periodo. Se recomienda revisar los detalles en la sección de contratos.
          </p>
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN PAGE COMPONENT ====================
export default function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        setShowLoginModal={setShowLoginModal}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
            Dashboard de Transparencia
          </h2>
          <p className="text-gray-500 mt-1">
            Monitoreo de obras públicas en el Estado de Puebla | Actualizado: Enero 2026
          </p>
        </div>

        {/* Alert Banner */}
        <AlertBanner />

        {/* KPI Cards */}
        <section id="dashboard" className="mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <KPICard
              title="Inversión Total"
              value={formatCurrency(mockData.kpis.totalInversion)}
              subtitle="Obras públicas 2025"
              icon={TrendingUp}
              trend={{ value: 12.5, label: "vs 2024" }}
              color="blue"
            />
            <KPICard
              title="Total de Contratos"
              value={mockData.kpis.totalContratos.toString()}
              subtitle="Contratos activos"
              icon={FileText}
              trend={{ value: 8.3, label: "vs 2024" }}
              color="green"
            />
            <KPICard
              title="Empresas Poblanas"
              value={`${mockData.kpis.empresasLocales}%`}
              subtitle="PyMES locales participando"
              icon={Users}
              trend={{ value: 5.2, label: "vs 2024" }}
              color="blue"
            />
            <KPICard
              title="Obras con Alerta"
              value={(mockData.kpis.obrasSuspendidas + mockData.kpis.obrasRetrasadas).toString()}
              subtitle={`${mockData.kpis.obrasSuspendidas} suspendidas, ${mockData.kpis.obrasRetrasadas} retrasadas`}
              icon={AlertTriangle}
              color="red"
            />
          </div>
        </section>

        {/* Charts Section */}
        <section className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ParticipacionChart />
            <InversionMunicipioChart />
          </div>
        </section>

        {/* Map Section */}
        <section id="mapa" className="mb-8">
          <PueblaMap />
        </section>

        {/* Contracts Table */}
        <section id="contratos" className="mb-8">
          <ContractsTable />
        </section>

        {/* Hemeroteca Section */}
        <section id="hemeroteca" className="mb-8">
          <Hemeroteca isLoggedIn={isLoggedIn} setShowLoginModal={setShowLoginModal} />
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-8 pb-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">CMIC Puebla</p>
                <p className="text-sm text-gray-500">
                  Cámara Mexicana de la Industria de la Construcción
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              © 2026 Observatorio de Obras Públicas. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      </main>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={() => setIsLoggedIn(true)}
      />
    </div>
  );
}
