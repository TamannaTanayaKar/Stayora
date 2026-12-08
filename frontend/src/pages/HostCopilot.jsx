
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import { authDataContext } from "../Context/AuthContext";

import {
    ArrowLeft,
    Bot,
    FileText,
    TrendingUp,
    BarChart3,
    LoaderCircle,
    Copy,
    Check,
    Lightbulb,
    AlertCircle,
    WandSparkles
} from "lucide-react";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar
} from "recharts";


const chartColors = [
    "#648DB6",
    "#79A879",
    "#D8A05D",
    "#A5A5C7"
];

const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount || 0);
};


const HostCopilot = ({ properties = [], onBack }) => {

    // Get deployed backend URL from AuthContext
    const { serverUrl } = useContext(authDataContext);

    // API base URL
    const API = `${serverUrl.replace(/\/$/, "")}/api/host-copilot`;

    // Selected property
    const [selectedProperty, setSelectedProperty] = useState("");

    // AI feature results
    const [generatedText, setGeneratedText] = useState("");
    const [assessment, setAssessment] = useState(null);
    const [insights, setInsights] = useState(null);

    // Loading and error states
    const [loadingAction, setLoadingAction] = useState("");
    const [error, setError] = useState("");

    // Copy button state
    const [copied, setCopied] = useState(false);


    // Select the first property automatically
    useEffect(() => {
        if (properties.length > 0 && !selectedProperty) {
            setSelectedProperty(properties[0]._id);
        }
    }, [properties, selectedProperty]);


    // Handle property selection
    const handlePropertyChange = (event) => {
        setSelectedProperty(event.target.value);

        // Clear previous property-specific results
        setGeneratedText("");
        setAssessment(null);
        setError("");
    };


    // 1. Generate property description
    const handleGenerateDescription = async () => {

        if (!selectedProperty) {
            setError("Please select a property first.");
            return;
        }

        try {
            setLoadingAction("description");
            setError("");
            setGeneratedText("");

            const response = await axios.post(
                `${API}/generate-description`,
                {
                    propertyId: selectedProperty
                },
                {
                    withCredentials: true
                }
            );

            setGeneratedText(response.data.generatedText);

        } catch (err) {
            console.error("Description Generation Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to generate the property description."
            );

        } finally {
            setLoadingAction("");
        }
    };


    // 2. Get listing improvement assessment
    const handleListingAssessment = async () => {

        if (!selectedProperty) {
            setError("Please select a property first.");
            return;
        }

        try {
            setLoadingAction("assessment");
            setError("");
            setAssessment(null);

            const response = await axios.post(
                `${API}/listing-improvements`,
                {
                    propertyId: selectedProperty
                },
                {
                    withCredentials: true
                }
            );

            setAssessment(response.data.assessment);

        } catch (err) {
            console.error("Listing Assessment Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to assess your property listing."
            );

        } finally {
            setLoadingAction("");
        }
    };


    // 3. Get hosting insights
    const handleHostingInsights = async () => {

        try {
            setLoadingAction("insights");
            setError("");
            setInsights(null);

            const response = await axios.get(
                `${API}/hosting-insights`,
                {
                    withCredentials: true
                }
            );

            setInsights(response.data.insights);

        } catch (err) {
            console.error("Hosting Insights Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to generate hosting insights."
            );

        } finally {
            setLoadingAction("");
        }
    };


    // Copy generated description
    const handleCopy = async () => {

        try {
            await navigator.clipboard.writeText(generatedText);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (err) {
            console.error("Copy Error:", err);
            setError("Unable to copy the generated text.");
        }
    };


    // Prepare hosting chart data
    const statistics = insights?.statistics;

    const monthlyData = (statistics?.monthlyTrend || []).map(item => ({
        ...item,
        displayMonth: new Date(
            `${item.month}-01T00:00:00`
        ).toLocaleDateString("en-IN", {
            month: "short",
            year: "2-digit"
        })
    }));

    const statusData = Object.entries(
        statistics?.bookingStatus || {}
    )
        .map(([status, count]) => ({
            status,
            count
        }))
        .filter(item => item.count > 0);

    const propertyData = statistics?.propertyPerformance || [];


    // Listing assessment categories
    const categoryLabels = {
        titleQuality: "Title Quality",
        descriptionQuality: "Description Quality",
        amenitiesInformation: "Amenities Information",
        listingCompleteness: "Listing Completeness"
    };


    return (

        <div className="min-h-screen bg-[#FAF7F2] px-4 py-8 md:px-8">

            <div className="mx-auto max-w-7xl">


                {/* HEADER */}

                <div className="mb-8">

                    <button
                        onClick={onBack}
                        className="mb-6 flex items-center gap-2 text-sm font-medium text-[#648DB6] hover:text-[#2C3E50]"
                    >
                        <ArrowLeft size={18} />
                        Back to Dashboard
                    </button>


                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-center gap-4">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#648DB6]/10 text-[#648DB6]">
                                <Bot size={30} />
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-[#2C3E50] md:text-3xl">
                                    AI Host Copilot
                                </h1>

                                <p className="mt-1 text-sm text-gray-500">
                                    Your intelligent assistant for smarter hosting.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>



                {/* ERROR MESSAGE */}

                {error && (

                    <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                        <AlertCircle size={20} className="mt-0.5 shrink-0" />

                        <p>{error}</p>

                        <button
                            onClick={() => setError("")}
                            className="ml-auto font-semibold"
                        >
                            ×
                        </button>

                    </div>

                )}



                {/* PROPERTY SELECTOR */}

                <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">

                    <div className="mb-3 flex items-center gap-2">
                        <FileText size={19} className="text-[#648DB6]" />

                        <h2 className="font-semibold text-[#2C3E50]">
                            Select your property
                        </h2>
                    </div>


                    {properties.length > 0 ? (

                        <select
                            value={selectedProperty}
                            onChange={handlePropertyChange}
                            className="w-full rounded-xl border border-gray-200 bg-[#FAF7F2] px-4 py-3 text-sm text-[#2C3E50] outline-none focus:border-[#648DB6] md:max-w-xl"
                        >

                            <option value="">
                                Choose a property
                            </option>

                            {properties.map(property => (

                                <option
                                    key={property._id}
                                    value={property._id}
                                >
                                    {property.title}
                                </option>

                            ))}

                        </select>

                    ) : (

                        <p className="rounded-xl bg-[#FAF7F2] p-4 text-sm text-gray-500">
                            You haven't listed any properties yet. Add a property to use the AI listing tools.
                        </p>

                    )}

                </div>



                {/* FEATURE CARDS */}

                <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">


                    {/* DESCRIPTION GENERATOR */}

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#648DB6]/10 text-[#648DB6]">
                            <FileText size={24} />
                        </div>

                        <h3 className="mb-2 text-lg font-semibold text-[#2C3E50]">
                            AI Description Generator
                        </h3>

                        <p className="mb-6 min-h-[60px] text-sm leading-6 text-gray-500">
                            Create attractive and professional property descriptions using your actual listing details.
                        </p>

                        <button
                            onClick={handleGenerateDescription}
                            disabled={!selectedProperty || loadingAction !== ""}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#648DB6] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#52799F] disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            {loadingAction === "description" ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <WandSparkles size={18} />
                                    Generate Description
                                </>
                            )}

                        </button>

                    </div>



                    {/* LISTING ADVISOR */}

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#79A879]/10 text-[#79A879]">
                            <Lightbulb size={24} />
                        </div>

                        <h3 className="mb-2 text-lg font-semibold text-[#2C3E50]">
                            Listing Improvement Advisor
                        </h3>

                        <p className="mb-6 min-h-[60px] text-sm leading-6 text-gray-500">
                            Evaluate your listing with an AI score and get practical recommendations for improvement.
                        </p>

                        <button
                            onClick={handleListingAssessment}
                            disabled={!selectedProperty || loadingAction !== ""}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#79A879] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#638F63] disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            {loadingAction === "assessment" ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Analysing...
                                </>
                            ) : (
                                <>
                                    <TrendingUp size={18} />
                                    Analyse Listing
                                </>
                            )}

                        </button>

                    </div>



                    {/* HOSTING INSIGHTS */}

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8A05D]/10 text-[#D8A05D]">
                            <BarChart3 size={24} />
                        </div>

                        <h3 className="mb-2 text-lg font-semibold text-[#2C3E50]">
                            AI Hosting Insights
                        </h3>

                        <p className="mb-6 min-h-[60px] text-sm leading-6 text-gray-500">
                            Understand your booking performance through statistics, charts and AI-powered observations.
                        </p>

                        <button
                            onClick={handleHostingInsights}
                            disabled={loadingAction !== ""}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D8A05D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#BD8746] disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            {loadingAction === "insights" ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Analysing...
                                </>
                            ) : (
                                <>
                                    <BarChart3 size={18} />
                                    View Hosting Insights
                                </>
                            )}

                        </button>

                    </div>

                </div>



                {/* GENERATED DESCRIPTION RESULT */}

                {generatedText && (

                    <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

                        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                            <div>
                                <h2 className="text-xl font-bold text-[#2C3E50]">
                                    Generated Property Description
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Review and edit the AI-generated content before using it.
                                </p>
                            </div>

                            <button
                                onClick={handleCopy}
                                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-[#648DB6] hover:bg-[#648DB6]/5"
                            >
                                {copied ? (
                                    <>
                                        <Check size={17} />
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <Copy size={17} />
                                        Copy Text
                                    </>
                                )}
                            </button>

                        </div>


                        <textarea
                            value={generatedText}
                            onChange={(event) => setGeneratedText(event.target.value)}
                            rows={9}
                            className="w-full resize-y rounded-xl border border-gray-200 bg-[#FAF7F2] p-4 text-sm leading-7 text-[#2C3E50] outline-none focus:border-[#648DB6]"
                        />

                        <p className="mt-3 text-xs text-gray-400">
                            This is a suggestion only. Your existing property listing will not be changed automatically.
                        </p>

                    </div>

                )}



                {/* LISTING ASSESSMENT RESULT */}

                {assessment && (

                    <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

                        <div className="mb-7">
                            <h2 className="text-xl font-bold text-[#2C3E50]">
                                Listing Assessment
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                AI evaluation of your property listing.
                            </p>
                        </div>


                        {/* OVERALL SCORE */}

                        <div className="mb-8 flex flex-col items-center justify-center rounded-2xl bg-[#FAF7F2] p-7 text-center sm:flex-row sm:gap-8 sm:text-left">

                            <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-8 border-[#648DB6] bg-white">

                                <span className="text-3xl font-bold text-[#2C3E50]">
                                    {assessment.overallScore ?? "—"}
                                </span>

                                <span className="text-xs text-gray-500">
                                    / 10
                                </span>

                            </div>

                            <div className="mt-4 sm:mt-0">

                                <h3 className="text-xl font-bold text-[#2C3E50]">
                                    {assessment.rating || "Listing Score"}
                                </h3>

                                <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                                    Your overall listing quality score based on four evaluation categories.
                                </p>

                            </div>

                        </div>



                        {/* CATEGORY SCORES */}

                        <h3 className="mb-4 font-semibold text-[#2C3E50]">
                            Category Breakdown
                        </h3>

                        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

                            {Object.entries(
                                assessment.categoryScores || {}
                            ).map(([key, value]) => (

                                <div
                                    key={key}
                                    className="rounded-xl border border-gray-100 p-4"
                                >

                                    <div className="mb-3 flex items-center justify-between gap-3">

                                        <span className="text-sm font-medium text-[#2C3E50]">
                                            {categoryLabels[key] || key}
                                        </span>

                                        <span className="font-bold text-[#648DB6]">
                                            {value.score}/10
                                        </span>

                                    </div>


                                    <div className="mb-3 h-2 overflow-hidden rounded-full bg-gray-100">

                                        <div
                                            className="h-full rounded-full bg-[#648DB6]"
                                            style={{
                                                width: `${Math.max(
                                                    0,
                                                    Math.min(100, Number(value.score) * 10)
                                                )}%`
                                            }}
                                        />

                                    </div>


                                    <p className="text-sm leading-6 text-gray-500">
                                        {value.feedback}
                                    </p>

                                </div>

                            ))}

                        </div>



                        {/* STRENGTHS */}

                        <div className="mb-6">

                            <h3 className="mb-3 font-semibold text-[#2C3E50]">
                                <span className="text-[#79A879]">✓</span> Listing Strengths
                            </h3>

                            <ul className="space-y-2">

                                {(assessment.strengths || []).map((item, index) => (

                                    <li
                                        key={index}
                                        className="rounded-lg bg-[#79A879]/5 p-3 text-sm leading-6 text-gray-600"
                                    >
                                        {item}
                                    </li>

                                ))}

                            </ul>

                        </div>



                        {/* AREAS OF IMPROVEMENT */}

                        <div className="mb-6">

                            <h3 className="mb-3 font-semibold text-[#2C3E50]">
                                Areas of Improvement
                            </h3>

                            <ul className="space-y-2">

                                {(assessment.areasOfImprovement || []).map((item, index) => (

                                    <li
                                        key={index}
                                        className="rounded-lg bg-[#D8A05D]/10 p-3 text-sm leading-6 text-gray-600"
                                    >
                                        {item}
                                    </li>

                                ))}

                            </ul>

                        </div>



                        {/* RECOMMENDATIONS */}

                        <div>

                            <h3 className="mb-3 font-semibold text-[#2C3E50]">
                                AI Recommendations
                            </h3>

                            <ul className="space-y-2">

                                {(assessment.recommendations || []).map((item, index) => (

                                    <li
                                        key={index}
                                        className="flex items-start gap-3 rounded-lg bg-[#648DB6]/5 p-3 text-sm leading-6 text-gray-600"
                                    >
                                        <Lightbulb
                                            size={17}
                                            className="mt-1 shrink-0 text-[#648DB6]"
                                        />

                                        {item}
                                    </li>

                                ))}

                            </ul>

                        </div>

                    </div>

                )}



                {/* HOSTING INSIGHTS RESULT */}

                {insights && (

                    <div className="mb-8">

                        <div className="mb-6">

                            <h2 className="text-xl font-bold text-[#2C3E50]">
                                Your Hosting Performance
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Actual booking statistics with AI-powered analysis.
                            </p>

                        </div>



                        {/* KPI CARDS */}

                        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                <p className="text-sm text-gray-500">
                                    Total Properties
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-[#2C3E50]">
                                    {statistics?.totalProperties || 0}
                                </h3>
                            </div>


                            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                <p className="text-sm text-gray-500">
                                    Total Bookings
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-[#648DB6]">
                                    {statistics?.totalBookings || 0}
                                </h3>
                            </div>


                            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                <p className="text-sm text-gray-500">
                                    Booking Value
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-[#79A879]">
                                    {formatCurrency(statistics?.bookingValue)}
                                </h3>

                                <p className="mt-1 text-xs text-gray-400">
                                    Confirmed and completed booking value
                                </p>
                            </div>


                            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                <p className="text-sm text-gray-500">
                                    Completed Bookings
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-[#D8A05D]">
                                    {statistics?.bookingStatus?.Completed || 0}
                                </h3>
                            </div>

                        </div>



                        {/* CHARTS */}

                        <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-2">


                            {/* MONTHLY BOOKINGS */}

                            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                                <h3 className="mb-1 font-semibold text-[#2C3E50]">
                                    Monthly Booking Trend
                                </h3>

                                <p className="mb-5 text-xs text-gray-400">
                                    Bookings grouped by their creation date
                                </p>


                                {monthlyData.length > 0 ? (

                                    <div className="h-[280px] w-full">

                                        <ResponsiveContainer width="100%" height="100%">

                                            <LineChart data={monthlyData}>

                                                <CartesianGrid
                                                    strokeDasharray="3 3"
                                                    stroke="#EAEAEA"
                                                />

                                                <XAxis
                                                    dataKey="displayMonth"
                                                    tick={{ fontSize: 11 }}
                                                />

                                                <YAxis
                                                    allowDecimals={false}
                                                    tick={{ fontSize: 11 }}
                                                />

                                                <Tooltip />

                                                <Line
                                                    type="monotone"
                                                    dataKey="bookings"
                                                    stroke="#648DB6"
                                                    strokeWidth={3}
                                                    dot={{ r: 4 }}
                                                    activeDot={{ r: 6 }}
                                                />

                                            </LineChart>

                                        </ResponsiveContainer>

                                    </div>

                                ) : (

                                    <p className="py-16 text-center text-sm text-gray-400">
                                        No booking trend data available yet.
                                    </p>

                                )}

                            </div>



                            {/* BOOKING STATUS */}

                            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                                <h3 className="mb-1 font-semibold text-[#2C3E50]">
                                    Booking Status Distribution
                                </h3>

                                <p className="mb-5 text-xs text-gray-400">
                                    Breakdown of all booking statuses
                                </p>


                                {statusData.length > 0 ? (

                                    <div className="h-[280px] w-full">

                                        <ResponsiveContainer width="100%" height="100%">

                                            <PieChart>

                                                <Pie
                                                    data={statusData}
                                                    dataKey="count"
                                                    nameKey="status"
                                                    cx="50%"
                                                    cy="50%"
                                                    outerRadius={95}
                                                    innerRadius={55}
                                                    paddingAngle={3}
                                                    label={({ status, percent }) =>
                                                        `${status} ${(percent * 100).toFixed(0)}%`
                                                    }
                                                >

                                                    {statusData.map((entry, index) => (

                                                        <Cell
                                                            key={entry.status}
                                                            fill={chartColors[index % chartColors.length]}
                                                        />

                                                    ))}

                                                </Pie>

                                                <Tooltip />

                                            </PieChart>

                                        </ResponsiveContainer>

                                    </div>

                                ) : (

                                    <p className="py-16 text-center text-sm text-gray-400">
                                        No booking status data available yet.
                                    </p>

                                )}

                            </div>

                        </div>



                        {/* PROPERTY PERFORMANCE */}

                        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                            <h3 className="mb-1 font-semibold text-[#2C3E50]">
                                Property-wise Performance
                            </h3>

                            <p className="mb-5 text-xs text-gray-400">
                                Total bookings received by each property
                            </p>


                            {propertyData.length > 0 ? (

                                <div className="h-[320px] w-full">

                                    <ResponsiveContainer width="100%" height="100%">

                                        <BarChart
                                            data={propertyData}
                                            margin={{
                                                top: 10,
                                                right: 10,
                                                left: 0,
                                                bottom: 50
                                            }}
                                        >

                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="#EAEAEA"
                                            />

                                            <XAxis
                                                dataKey="propertyTitle"
                                                interval={0}
                                                angle={-25}
                                                textAnchor="end"
                                                tick={{ fontSize: 10 }}
                                            />

                                            <YAxis
                                                allowDecimals={false}
                                                tick={{ fontSize: 11 }}
                                            />

                                            <Tooltip />

                                            <Bar
                                                dataKey="totalBookings"
                                                name="Total Bookings"
                                                fill="#79A879"
                                                radius={[6, 6, 0, 0]}
                                            />

                                        </BarChart>

                                    </ResponsiveContainer>

                                </div>

                            ) : (

                                <p className="py-12 text-center text-sm text-gray-400">
                                    No property performance data available.
                                </p>

                            )}

                        </div>



                        {/* AI HOSTING ANALYSIS */}

                        <div className="rounded-2xl border border-[#648DB6]/20 bg-white p-6 shadow-sm md:p-8">

                            <div className="mb-5 flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#648DB6]/10 text-[#648DB6]">
                                    <Bot size={24} />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-[#2C3E50]">
                                        AI Business Analysis
                                    </h3>

                                    <p className="text-xs text-gray-400">
                                        Insights generated from your booking data
                                    </p>
                                </div>

                            </div>


                            <div className="mb-6 rounded-xl bg-[#FAF7F2] p-5">

                                <h4 className="mb-2 font-semibold text-[#2C3E50]">
                                    Overall Summary
                                </h4>

                                <p className="text-sm leading-7 text-gray-600">
                                    {insights.aiInsights?.summary ||
                                        "No summary available."}
                                </p>

                            </div>



                            {/* OBSERVATIONS */}

                            <div className="mb-6">

                                <h4 className="mb-3 font-semibold text-[#2C3E50]">
                                    Key Observations
                                </h4>

                                <ul className="space-y-3">

                                    {(insights.aiInsights?.observations || []).map(
                                        (item, index) => (

                                            <li
                                                key={index}
                                                className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                                            >

                                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#648DB6]" />

                                                {item}

                                            </li>

                                        )
                                    )}

                                </ul>

                            </div>



                            {/* RECOMMENDATIONS */}

                            <div>

                                <h4 className="mb-3 font-semibold text-[#2C3E50]">
                                    AI Recommendations
                                </h4>

                                <ul className="space-y-3">

                                    {(insights.aiInsights?.recommendations || []).map(
                                        (item, index) => (

                                            <li
                                                key={index}
                                                className="flex items-start gap-3 rounded-xl bg-[#79A879]/5 p-4 text-sm leading-6 text-gray-600"
                                            >

                                                <Lightbulb
                                                    size={18}
                                                    className="mt-1 shrink-0 text-[#79A879]"
                                                />

                                                {item}

                                            </li>

                                        )
                                    )}

                                </ul>

                            </div>

                        </div>

                    </div>

                )}



                {/* FOOTER */}

                <div className="mt-10 border-t border-gray-200 pt-6 text-center">

                    <div className="mb-2 flex items-center justify-center gap-2 text-[#648DB6]">
                        <Bot size={18} />
                        <span className="font-semibold">
                            Stayora AI Host Copilot
                        </span>
                    </div>

                    <p className="text-xs text-gray-400">
                        Smarter insights. Better listings. A better hosting experience.
                    </p>

                </div>


            </div>

        </div>

    );

};


export default HostCopilot;

