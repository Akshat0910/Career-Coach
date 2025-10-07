"use client";

import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  BriefcaseIcon, LineChart, TrendingUp, TrendingDown, Brain,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const DashboardView = ({ insights }) => {
  const salaryData = insights.salaryRanges.map((range) => ({
    name: range.role,
    min: range.min / 1000,
    max: range.max / 1000,
    median: range.median / 1000,
  }));

  const getDemandLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case "high": return "bg-green-500";
      case "medium": return "bg-yellow-500";
      case "low": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };
  const getMarketOutlookInfo = (outlook) => {
    switch (outlook.toLowerCase()) {
      case "positive": return { icon: TrendingUp, color: "text-green-500 bg-green-100" };
      case "neutral": return { icon: LineChart, color: "text-yellow-500 bg-yellow-100" };
      case "negative": return { icon: TrendingDown, color: "text-red-500 bg-red-100" };
      default: return { icon: LineChart, color: "text-gray-500 bg-gray-100" };
    }
  };

  const OutlookIcon = getMarketOutlookInfo(insights.marketOutlook).icon;
  const outlookColor = getMarketOutlookInfo(insights.marketOutlook).color;

  const lastUpdatedDate = format(new Date(insights.lastUpdated), "dd/MM/yyyy");
  const nextUpdateDistance = formatDistanceToNow(
    new Date(insights.nextUpdate), { addSuffix: true }
  );

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Header Badge */}
      <div className="flex justify-between items-center">
        {/* Modern badge styling */}
        <Badge variant="outline" className="px-4 py-1 text-sm font-medium border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-white">
          Last updated: {lastUpdatedDate}
        </Badge>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            title: "Market Outlook",
            icon: <div className={`rounded-full p-2 ${outlookColor} shadow-sm`}>
              <OutlookIcon className={`h-6 w-6`} />
            </div>,
            value: insights.marketOutlook,
            desc: `Next update ${nextUpdateDistance}`,
          },
          {
            title: "Industry Growth",
            icon: <div className="rounded-full p-2 bg-indigo-100 shadow-sm">
              <TrendingUp className="h-6 w-6 text-indigo-500" />
            </div>,
            value: `${insights.growthRate.toFixed(1)}%`,
            progress: insights.growthRate,
          },
          {
            title: "Demand Level",
            icon: <div className="rounded-full p-2 bg-pink-100 shadow-sm">
              <BriefcaseIcon className="h-6 w-6 text-pink-500" />
            </div>,
            value: insights.demandLevel,
            demandColor: getDemandLevelColor(insights.demandLevel),
          },
          {
            title: "Top Skills",
            icon: <div className="rounded-full p-2 bg-teal-100 shadow-sm">
              <Brain className="h-6 w-6 text-teal-500" />
            </div>,
            skills: insights.topSkills,
          },
        ].map((card, i) => (
          <Card
            key={i}
            className="border border-blue-100 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all bg-gradient-to-b from-card/60 via-white to-card/70 rounded-2xl"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold text-zinc-800">{card.title}</CardTitle>
              {card.icon}
            </CardHeader>
            <CardContent>
              {card.value && (
                <div className="text-3xl font-bold tracking-tight text-blue-600 animate-fadeUp">{card.value}</div>
              )}
              {card.progress && (
                <div className="mt-3">
                  <Progress value={card.progress} className="rounded-full bg-blue-50" />
                </div>
              )}
              {card.demandColor && (
                <div className={`h-2 w-full rounded-full mt-3 ${card.demandColor} animate-pulse`} />
              )}
              {card.desc && (
                <p className="text-xs text-muted-foreground mt-1 italic">
                  {card.desc}
                </p>
              )}
              {card.skills && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {card.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-gradient-to-r from-blue-100 to-teal-100 text-blue-800 shadow hover:scale-105 transition-transform"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Salary Ranges Chart */}
      <Card className="col-span-4 border border-indigo-100 shadow-lg hover:shadow-xl rounded-2xl bg-white/80">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-indigo-700">Salary Ranges by Role</CardTitle>
          <CardDescription className="italic text-zinc-600">Min, median, and max salaries (in thousands)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[380px] rounded-xl bg-blue-50 p-2 shadow-inner">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData} barGap={6}>
                <CartesianGrid strokeDasharray="8 8" stroke="#dbeafe" />
                <XAxis dataKey="name" tick={{ fontSize: 14, fill: "#1e293b" }} />
                <YAxis />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white border rounded-lg p-2 shadow-md text-sm text-blue-700">
                          <p className="font-semibold mb-1">{label}</p>
                          {payload.map((item) => (
                            <p key={item.name}>
                              {item.name}: ${item.value}K
                            </p>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="min" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="median" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="max" fill="#0f172a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Industry Trends & Recommended Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border border-blue-100 hover:shadow-xl rounded-2xl transition-all bg-gradient-to-b from-white/90 to-blue-50">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-blue-900">Key Industry Trends</CardTitle>
            <CardDescription>
              Insights shaping the current job landscape
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {insights.keyTrends.map((trend, index) => (
                <li
                  key={index}
                  className="flex items-start space-x-3 text-base leading-relaxed"
                >
                  <div className="h-3 w-3 mt-2 rounded-full bg-blue-500 animate-pulse" />
                  <span>{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border border-blue-100 hover:shadow-xl rounded-2xl transition-all bg-gradient-to-b from-white/90 to-teal-50">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-blue-900">Recommended Skills</CardTitle>
            <CardDescription>
              Skills worth investing your time in
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {insights.recommendedSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="text-base font-semibold bg-gradient-to-r from-blue-50 to-teal-100 text-blue-700 hover:bg-teal-200/80 shadow"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;
