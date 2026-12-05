import { useState, useEffect, useRef, useMemo } from "react";
import RunsView from "./Runs.jsx";

const HEALTH_DATA = {
  fitnessAge: { bio: 27.8, chrono: 35, bmi: 24.2, rhr: 38, vo2max: 52.9 },
  weight: [
    ["2026-01-13",73.6],["2026-01-17",73.1],["2026-01-20",73.1],["2026-02-12",73.5],["2026-02-15",73.9],["2026-02-24",74.3],["2026-02-28",75.5],["2026-03-04",73.4],
    ["2026-03-08",72.3],["2026-03-12",73.1],["2026-03-16",73.2],["2026-03-19",73.2],["2026-03-22",74.1],["2026-03-23",73.5],["2026-03-24",72.9],["2026-04-16",75.0],
    ["2026-05-12",75.9],["2026-05-17",76.7],["2026-08-04",75.5],["2026-08-13",75.2],["2026-08-14",74.9],["2026-08-29",76.9],["2026-09-02",76.7],["2026-09-11",76.2],
    ["2026-09-12",75.6],["2026-09-24",76.2],["2026-10-01",76.7],["2026-10-05",76.2],["2026-10-06",76.4],["2026-10-07",76.8],["2026-10-08",76.8],["2026-10-09",76.8],
    ["2026-10-12",76.2],["2026-10-14",76.6],["2026-11-01",77.9],["2026-11-18",76.3],["2026-11-23",76.3],["2026-12-05",76.0],
  ],
  vo2max: [
    ["2026-03-09",52],["2026-03-17",53],["2026-03-21",53],["2026-03-24",53],
    ["2026-04-03",54],["2026-04-05",55],["2026-04-11",55],["2026-04-12",56],
    ["2026-04-18",55],["2026-04-19",55],["2026-04-27",55],["2026-04-28",55],
  ],
  daily: [
    {date:"2026-04-14",hrv:116,rhr:44,spo2:97,resp:12.9,sleep_score:null},
    {date:"2026-04-15",hrv:82,rhr:41,spo2:96,resp:12.0,sleep_score:null},
    {date:"2026-04-16",hrv:100,rhr:42,spo2:97,resp:12.3,sleep_score:null},
    {date:"2026-04-17",hrv:96,rhr:41,spo2:98,resp:11.5,sleep_score:null},
    {date:"2026-04-18",hrv:128,rhr:42,spo2:97,resp:13.0,sleep_score:null},
    {date:"2026-04-19",hrv:120,rhr:41,spo2:98,resp:12.6,sleep_score:null},
    {date:"2026-04-20",hrv:105,rhr:44,spo2:97,resp:13.2,sleep_score:null},
    {date:"2026-04-21",hrv:97,rhr:41,spo2:97,resp:12.2,sleep_score:null},
    {date:"2026-04-22",hrv:101,rhr:40,spo2:99,resp:11.0,sleep_score:null},
    {date:"2026-04-23",hrv:80,rhr:42,spo2:97,resp:11.6,sleep_score:null},
    {date:"2026-04-24",hrv:75,rhr:40,spo2:99,resp:11.6,sleep_score:null},
    {date:"2026-04-25",hrv:96,rhr:46,spo2:99,resp:13.8,sleep_score:null},
    {date:"2026-04-26",hrv:114,rhr:42,spo2:100,resp:12.2,sleep_score:null},
    {date:"2026-04-27",hrv:128,rhr:40,spo2:99,resp:12.0,sleep_score:null},
    {date:"2026-04-28",hrv:135,rhr:40,spo2:99,resp:12.0,sleep_score:null},
    {date:"2026-04-29",hrv:140,rhr:40,spo2:96,resp:13.2,sleep_score:null},
    {date:"2026-04-30",hrv:154,rhr:40,spo2:95,resp:8.8,sleep_score:95},
    {date:"2026-05-01",hrv:167,rhr:41,spo2:98,resp:10.6,sleep_score:76},
    {date:"2026-05-02",hrv:176,rhr:40,spo2:98,resp:12.4,sleep_score:83},
    {date:"2026-05-03",hrv:29,rhr:69,spo2:91,resp:16.0,sleep_score:null},
    {date:"2026-05-14",hrv:110,rhr:47,spo2:96,resp:13.0,sleep_score:88},
    {date:"2026-05-15",hrv:123,rhr:41,spo2:96,resp:12.0,sleep_score:75},
    {date:"2026-05-16",hrv:92,rhr:49,spo2:96,resp:14.0,sleep_score:null},
    {date:"2026-05-17",hrv:115,rhr:44,spo2:98,resp:12.0,sleep_score:95},
    {date:"2026-05-19",hrv:121,rhr:43,spo2:97,resp:12.0,sleep_score:95},
    {date:"2026-05-20",hrv:93,rhr:42,spo2:97,resp:11.0,sleep_score:88},
    {date:"2026-05-21",hrv:124,rhr:42,spo2:96,resp:12.0,sleep_score:95},
    {date:"2026-05-23",hrv:98,rhr:40,spo2:94,resp:10.0,sleep_score:95},
    {date:"2026-05-24",hrv:114,rhr:43,spo2:94,resp:12.0,sleep_score:95},
    {date:"2026-05-25",hrv:105,rhr:42,spo2:94,resp:12.0,sleep_score:88},
    {date:"2026-05-26",hrv:109,rhr:44,spo2:94,resp:13.0,sleep_score:95},
    {date:"2026-05-27",hrv:102,rhr:45,spo2:95,resp:13.0,sleep_score:null},
    {date:"2026-05-28",hrv:128,rhr:41,spo2:94,resp:11.0,sleep_score:95},
    {date:"2026-05-30",hrv:100,rhr:43,spo2:96,resp:12.0,sleep_score:88},
    {date:"2026-05-31",hrv:124,rhr:40,spo2:93,resp:12.0,sleep_score:95},
    {date:"2026-06-05",hrv:126,rhr:41,spo2:98,resp:11.0,sleep_score:88},
    {date:"2026-06-07",hrv:116,rhr:41,spo2:94,resp:12.0,sleep_score:95},
    {date:"2026-06-09",hrv:98,rhr:39,spo2:96,resp:11.0,sleep_score:95},
    {date:"2026-06-11",hrv:106,rhr:39,spo2:97,resp:11.0,sleep_score:95},
    {date:"2026-06-16",hrv:128,rhr:40,spo2:97,resp:12.0,sleep_score:95},
    {date:"2026-06-18",hrv:52,rhr:41,spo2:94,resp:11.0,sleep_score:null},
    {date:"2026-06-21",hrv:80,rhr:40,spo2:95,resp:12.0,sleep_score:null},
    {date:"2026-06-23",hrv:48,rhr:38,spo2:95,resp:11.0,sleep_score:null},
    {date:"2026-06-24",hrv:107,rhr:44,spo2:96,resp:13.0,sleep_score:null},
    {date:"2026-06-25",hrv:104,rhr:39,spo2:97,resp:11.0,sleep_score:95},
    {date:"2026-06-26",hrv:65,rhr:39,spo2:97,resp:11.0,sleep_score:null},
    {date:"2026-06-27",hrv:92,rhr:38,spo2:97,resp:11.0,sleep_score:95},
    {date:"2026-06-28",hrv:102,rhr:38,spo2:95,resp:11.0,sleep_score:95},
    {date:"2026-06-30",hrv:117,rhr:39,spo2:96,resp:11.0,sleep_score:95},
    {date:"2026-07-08",hrv:118,rhr:41,spo2:96,resp:12.0,sleep_score:95},
    {date:"2026-07-12",hrv:115,rhr:45,spo2:98,resp:13.0,sleep_score:null},
    {date:"2026-07-16",hrv:72,rhr:41,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-07-17",hrv:46,rhr:42,spo2:96,resp:12.0,sleep_score:null},
    {date:"2026-07-19",hrv:100,rhr:40,spo2:94,resp:12.0,sleep_score:95},
    {date:"2026-07-20",hrv:103,rhr:40,spo2:97,resp:11.0,sleep_score:95},
    {date:"2026-07-21",hrv:48,rhr:38,spo2:96,resp:11.0,sleep_score:null},
    {date:"2026-07-23",hrv:106,rhr:40,spo2:99,resp:11.0,sleep_score:95},
    {date:"2026-07-24",hrv:111,rhr:43,spo2:99,resp:12.0,sleep_score:88},
    {date:"2026-07-27",hrv:117,rhr:40,spo2:97,resp:11.0,sleep_score:95},
    {date:"2026-07-30",hrv:99,rhr:44,spo2:94,resp:12.0,sleep_score:88},
    {date:"2026-08-01",hrv:116,rhr:42,spo2:95,resp:12.0,sleep_score:95},
    {date:"2026-08-03",hrv:85,rhr:39,spo2:96,resp:11.0,sleep_score:88},
    {date:"2026-08-04",hrv:121,rhr:39,spo2:96,resp:11.0,sleep_score:75},
    {date:"2026-08-07",hrv:85,rhr:42,spo2:94,resp:11.0,sleep_score:null},
    {date:"2026-08-08",hrv:56,rhr:55,spo2:97,resp:15.0,sleep_score:null},
    {date:"2026-08-09",hrv:57,rhr:57,spo2:98,resp:15.0,sleep_score:null},
    {date:"2026-08-10",hrv:109,rhr:44,spo2:98,resp:13.0,sleep_score:95},
    {date:"2026-08-11",hrv:110,rhr:46,spo2:96,resp:13.0,sleep_score:null},
    {date:"2026-08-12",hrv:110,rhr:44,spo2:96,resp:12.0,sleep_score:null},
    {date:"2026-08-13",hrv:90,rhr:43,spo2:95,resp:12.0,sleep_score:88},
    {date:"2026-08-14",hrv:105,rhr:40,spo2:95,resp:11.0,sleep_score:88},
    {date:"2026-08-15",hrv:92,rhr:48,spo2:95,resp:12.0,sleep_score:null},
    {date:"2026-08-16",hrv:112,rhr:42,spo2:97,resp:12.0,sleep_score:88},
    {date:"2026-08-17",hrv:120,rhr:42,spo2:93,resp:12.0,sleep_score:95},
    {date:"2026-08-18",hrv:114,rhr:40,spo2:96,resp:12.0,sleep_score:95},
    {date:"2026-08-19",hrv:85,rhr:40,spo2:97,resp:11.0,sleep_score:88},
    {date:"2026-08-20",hrv:119,rhr:43,spo2:97,resp:12.0,sleep_score:null},
    {date:"2026-08-21",hrv:77,rhr:50,spo2:97,resp:12.0,sleep_score:null},
    {date:"2026-08-22",hrv:57,rhr:59,spo2:97,resp:14.0,sleep_score:null},
    {date:"2026-08-23",hrv:91,rhr:41,spo2:98,resp:11.0,sleep_score:95},
    {date:"2026-08-24",hrv:101,rhr:42,spo2:99,resp:12.0,sleep_score:95},
    {date:"2026-08-25",hrv:102,rhr:43,spo2:97,resp:12.0,sleep_score:88},
    {date:"2026-08-26",hrv:109,rhr:43,spo2:96,resp:12.0,sleep_score:88},
    {date:"2026-08-27",hrv:81,rhr:42,spo2:92,resp:11.0,sleep_score:88},
    {date:"2026-08-28",hrv:43,rhr:47,spo2:96,resp:13.0,sleep_score:null},
    {date:"2026-08-29",hrv:83,rhr:49,spo2:94,resp:14.0,sleep_score:null},
    {date:"2026-08-30",hrv:72,rhr:50,spo2:98,resp:13.0,sleep_score:null},
    {date:"2026-08-31",hrv:93,rhr:42,spo2:95,resp:12.0,sleep_score:95},
    {date:"2026-09-01",hrv:96,rhr:44,spo2:96,resp:12.0,sleep_score:88},
    {date:"2026-09-02",hrv:56,rhr:40,spo2:97,resp:11.0,sleep_score:88},
    {date:"2026-09-03",hrv:32,rhr:67,spo2:94,resp:16.0,sleep_score:null},
    {date:"2026-09-04",hrv:95,rhr:42,spo2:95,resp:11.0,sleep_score:95},
    {date:"2026-09-05",hrv:125,rhr:43,spo2:98,resp:13.0,sleep_score:null},
    {date:"2026-09-06",hrv:111,rhr:41,spo2:94,resp:13.0,sleep_score:null},
    {date:"2026-09-07",hrv:69,rhr:40,spo2:93,resp:11.0,sleep_score:88},
    {date:"2026-09-08",hrv:47,rhr:41,spo2:95,resp:11.0,sleep_score:null},
    {date:"2026-09-09",hrv:104,rhr:40,spo2:96,resp:11.0,sleep_score:95},
    {date:"2026-09-10",hrv:110,rhr:39,spo2:96,resp:11.0,sleep_score:75},
    {date:"2026-09-11",hrv:103,rhr:38,spo2:96,resp:11.0,sleep_score:95},
    {date:"2026-09-12",hrv:55,rhr:40,spo2:98,resp:11.0,sleep_score:null},
    {date:"2026-09-13",hrv:105,rhr:38,spo2:96,resp:11.0,sleep_score:null},
    {date:"2026-09-14",hrv:124,rhr:39,spo2:94,resp:11.0,sleep_score:95},
    {date:"2026-09-15",hrv:112,rhr:40,spo2:97,resp:12.0,sleep_score:75},
    {date:"2026-09-16",hrv:129,rhr:38,spo2:97,resp:10.0,sleep_score:95},
    {date:"2026-09-17",hrv:122,rhr:39,spo2:95,resp:12.0,sleep_score:95},
    {date:"2026-09-18",hrv:101,rhr:40,spo2:95,resp:11.0,sleep_score:95},
    {date:"2026-09-19",hrv:39,rhr:56,spo2:96,resp:14.0,sleep_score:null},
    {date:"2026-09-20",hrv:57,rhr:41,spo2:93,resp:12.0,sleep_score:88},
    {date:"2026-09-21",hrv:98,rhr:40,spo2:94,resp:11.0,sleep_score:95},
    {date:"2026-09-22",hrv:81,rhr:39,spo2:93,resp:12.0,sleep_score:88},
    {date:"2026-09-23",hrv:105,rhr:40,spo2:95,resp:12.0,sleep_score:95},
    {date:"2026-09-24",hrv:59,rhr:42,spo2:95,resp:12.0,sleep_score:null},
    {date:"2026-09-25",hrv:90,rhr:39,spo2:93,resp:11.0,sleep_score:95},
    {date:"2026-09-26",hrv:117,rhr:39,spo2:96,resp:10.0,sleep_score:null},
    {date:"2026-09-27",hrv:60,rhr:38,spo2:93,resp:11.0,sleep_score:null},
    {date:"2026-09-28",hrv:65,rhr:40,spo2:96,resp:11.0,sleep_score:null},
    {date:"2026-09-29",hrv:106,rhr:41,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-09-30",hrv:100,rhr:39,spo2:97,resp:11.0,sleep_score:95},
    {date:"2026-10-01",hrv:118,rhr:40,spo2:96,resp:11.0,sleep_score:95},
    {date:"2026-10-02",hrv:71,rhr:54,spo2:98,resp:14.0,sleep_score:null},
    {date:"2026-10-03",hrv:43,rhr:62,spo2:97,resp:15.0,sleep_score:null},
    {date:"2026-10-04",hrv:79,rhr:40,spo2:91,resp:12.0,sleep_score:95},
    {date:"2026-10-05",hrv:94,rhr:40,spo2:96,resp:11.0,sleep_score:95},
    {date:"2026-10-06",hrv:52,rhr:43,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-10-07",hrv:56,rhr:44,spo2:93,resp:12.0,sleep_score:null},
    {date:"2026-10-08",hrv:93,rhr:44,spo2:97,resp:11.0,sleep_score:null},
    {date:"2026-10-09",hrv:63,rhr:41,spo2:94,resp:12.0,sleep_score:88},
    {date:"2026-10-10",hrv:83,rhr:47,spo2:97,resp:13.0,sleep_score:null},
    {date:"2026-10-11",hrv:91,rhr:43,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-10-12",hrv:78,rhr:45,spo2:98,resp:12.0,sleep_score:88},
    {date:"2026-10-13",hrv:70,rhr:46,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-10-14",hrv:84,rhr:47,spo2:98,resp:13.0,sleep_score:null},
    {date:"2026-10-15",hrv:31,rhr:68,spo2:98,resp:19.0,sleep_score:null},
    {date:"2026-10-16",hrv:88,rhr:51,spo2:98,resp:13.0,sleep_score:null},
    {date:"2026-10-17",hrv:78,rhr:50,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-10-18",hrv:110,rhr:44,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-10-19",hrv:113,rhr:42,spo2:98,resp:11.0,sleep_score:95},
    {date:"2026-10-20",hrv:107,rhr:44,spo2:98,resp:12.0,sleep_score:88},
    {date:"2026-10-21",hrv:111,rhr:46,spo2:98,resp:12.0,sleep_score:88},
    {date:"2026-10-22",hrv:112,rhr:46,spo2:98,resp:12.0,sleep_score:88},
    {date:"2026-10-23",hrv:106,rhr:43,spo2:98,resp:12.0,sleep_score:88},
    {date:"2026-10-24",hrv:80,rhr:53,spo2:98,resp:14.0,sleep_score:null},
    {date:"2026-10-25",hrv:123,rhr:43,spo2:98,resp:11.0,sleep_score:null},
    {date:"2026-10-26",hrv:100,rhr:45,spo2:98,resp:13.0,sleep_score:88},
    {date:"2026-10-27",hrv:83,rhr:41,spo2:98,resp:11.0,sleep_score:88},
    {date:"2026-10-28",hrv:114,rhr:44,spo2:98,resp:13.0,sleep_score:95},
    {date:"2026-10-29",hrv:113,rhr:43,spo2:98,resp:12.0,sleep_score:95},
    {date:"2026-10-30",hrv:91,rhr:45,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-10-31",hrv:72,rhr:54,spo2:98,resp:14.0,sleep_score:null},
    {date:"2026-11-01",hrv:107,rhr:43,spo2:98,resp:12.0,sleep_score:95},
    {date:"2026-11-02",hrv:110,rhr:42,spo2:98,resp:11.0,sleep_score:null},
    {date:"2026-11-03",hrv:111,rhr:43,spo2:98,resp:12.0,sleep_score:95},
    {date:"2026-11-04",hrv:110,rhr:42,spo2:98,resp:12.0,sleep_score:95},
    {date:"2026-11-05",hrv:116,rhr:43,spo2:98,resp:12.0,sleep_score:95},
    {date:"2026-11-06",hrv:84,rhr:41,spo2:98,resp:11.0,sleep_score:88},
    {date:"2026-11-07",hrv:96,rhr:42,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-11-08",hrv:64,rhr:39,spo2:98,resp:11.0,sleep_score:null},
    {date:"2026-11-09",hrv:105,rhr:38,spo2:98,resp:11.0,sleep_score:95},
    {date:"2026-11-10",hrv:130,rhr:42,spo2:98,resp:11.0,sleep_score:75},
    {date:"2026-11-11",hrv:51,rhr:43,spo2:98,resp:12.0,sleep_score:null},
    {date:"2026-11-12",hrv:53,rhr:42,spo2:98,resp:11.0,sleep_score:null},
    {date:"2026-11-13",hrv:42,rhr:39,spo2:98,resp:11.0,sleep_score:88},
    {date:"2026-11-14",hrv:45,rhr:37,spo2:98,resp:10.0,sleep_score:null},
    {date:"2026-11-15",hrv:85,rhr:36,spo2:95,resp:10.0,sleep_score:95},
    {date:"2026-11-16",hrv:108,rhr:40,spo2:95,resp:11.0,sleep_score:95},
    {date:"2026-11-17",hrv:80,rhr:38,spo2:94,resp:10.0,sleep_score:95},
    {date:"2026-11-18",hrv:73,rhr:39,spo2:96,resp:11.0,sleep_score:88},
    {date:"2026-11-19",hrv:81,rhr:41,spo2:93,resp:13.0,sleep_score:null},
    {date:"2026-11-20",hrv:57,rhr:41,spo2:97,resp:11.0,sleep_score:88},
    {date:"2026-11-21",hrv:84,rhr:37,spo2:97,resp:10.0,sleep_score:95},
    {date:"2026-11-22",hrv:39,rhr:40,spo2:95,resp:12.0,sleep_score:null},
    {date:"2026-11-23",hrv:82,rhr:41,spo2:97,resp:11.0,sleep_score:88},
    {date:"2026-11-24",hrv:43,rhr:39,spo2:96,resp:11.0,sleep_score:null},
    {date:"2026-11-25",hrv:66,rhr:41,spo2:94,resp:11.0,sleep_score:null},
    {date:"2026-11-26",hrv:42,rhr:42,spo2:95,resp:11.0,sleep_score:null},
    {date:"2026-11-27",hrv:42,rhr:43,spo2:95,resp:12.0,sleep_score:null},
    {date:"2026-11-28",hrv:58,rhr:40,spo2:95,resp:11.0,sleep_score:null},
    {date:"2026-11-29",hrv:52,rhr:42,spo2:94,resp:11.0,sleep_score:null},
    {date:"2026-11-30",hrv:78,rhr:42,spo2:96,resp:12.0,sleep_score:88},
    {date:"2026-12-01",hrv:64,rhr:47,spo2:97,resp:12.0,sleep_score:null},
    {date:"2026-12-02",hrv:57,rhr:43,spo2:98,resp:11.0,sleep_score:null},
    {date:"2026-12-03",hrv:70,rhr:48,spo2:97,resp:13.0,sleep_score:null},
    {date:"2026-12-04",hrv:43,rhr:60,spo2:93,resp:16.0,sleep_score:null},
    {date:"2026-12-05",hrv:64,rhr:44,spo2:96,resp:12.0,sleep_score:88},
  ],
  sleep: [
    {date:"2026-04-14",deep:111,rem:94,light:259,awake:0},
    {date:"2026-04-15",deep:194,rem:156,light:187,awake:3},
    {date:"2026-04-16",deep:84,rem:123,light:257,awake:1},
    {date:"2026-04-17",deep:146,rem:108,light:213,awake:2},
    {date:"2026-04-18",deep:100,rem:84,light:222,awake:0},
    {date:"2026-04-19",deep:141,rem:109,light:220,awake:1},
    {date:"2026-04-20",deep:92,rem:75,light:270,awake:26},
    {date:"2026-04-21",deep:155,rem:88,light:215,awake:4},
    {date:"2026-04-22",deep:113,rem:80,light:266,awake:1},
    {date:"2026-04-23",deep:110,rem:84,light:218,awake:7},
    {date:"2026-04-24",deep:177,rem:115,light:262,awake:2},
    {date:"2026-04-25",deep:53,rem:16,light:330,awake:9},
    {date:"2026-04-26",deep:97,rem:104,light:291,awake:3},
    {date:"2026-04-27",deep:127,rem:128,light:201,awake:18},
    {date:"2026-04-28",deep:102,rem:152,light:183,awake:0},
    {date:"2026-04-29",deep:124,rem:117,light:208,awake:17},
    {date:"2026-04-30",deep:84,rem:146,light:203,awake:23},
    {date:"2026-05-01",deep:50,rem:58,light:169,awake:69},
    {date:"2026-05-02",deep:132,rem:105,light:195,awake:58},
    {date:"2026-05-14",deep:70,rem:94,light:297,awake:2},
    {date:"2026-05-15",deep:114,rem:89,light:216,awake:0},
    {date:"2026-05-16",deep:102,rem:49,light:213,awake:9},
    {date:"2026-05-17",deep:93,rem:119,light:349,awake:3},
    {date:"2026-05-18",deep:129,rem:136,light:265,awake:0},
    {date:"2026-05-19",deep:100,rem:117,light:272,awake:2},
    {date:"2026-05-20",deep:139,rem:126,light:200,awake:4},
    {date:"2026-05-21",deep:101,rem:111,light:261,awake:5},
    {date:"2026-05-23",deep:110,rem:115,light:267,awake:8},
    {date:"2026-05-24",deep:77,rem:105,light:303,awake:3},
    {date:"2026-05-25",deep:106,rem:130,light:290,awake:5},
    {date:"2026-05-26",deep:111,rem:117,light:301,awake:2},
    {date:"2026-05-27",deep:109,rem:119,light:223,awake:29},
    {date:"2026-05-28",deep:134,rem:102,light:243,awake:0},
    {date:"2026-05-30",deep:121,rem:111,light:247,awake:10},
    {date:"2026-06-05",deep:114,rem:116,light:296,awake:3},
    {date:"2026-06-07",deep:93,rem:115,light:231,awake:1},
    {date:"2026-06-09",deep:151,rem:165,light:222,awake:1},
    {date:"2026-06-11",deep:112,rem:114,light:263,awake:17},
    {date:"2026-06-16",deep:76,rem:108,light:366,awake:1},
    {date:"2026-06-18",deep:192,rem:65,light:195,awake:21},
    {date:"2026-06-21",deep:152,rem:74,light:191,awake:25},
    {date:"2026-06-23",deep:174,rem:81,light:248,awake:8},
    {date:"2026-06-24",deep:65,rem:10,light:325,awake:0},
    {date:"2026-06-25",deep:130,rem:144,light:247,awake:0},
    {date:"2026-06-26",deep:114,rem:102,light:238,awake:15},
    {date:"2026-06-27",deep:132,rem:87,light:229,awake:8},
    {date:"2026-06-28",deep:121,rem:112,light:197,awake:3},
    {date:"2026-06-30",deep:103,rem:95,light:261,awake:8},
    {date:"2026-07-08",deep:112,rem:109,light:295,awake:2},
    {date:"2026-07-12",deep:44,rem:0,light:386,awake:2},
    {date:"2026-07-16",deep:97,rem:69,light:254,awake:10},
    {date:"2026-07-17",deep:191,rem:66,light:200,awake:12},
    {date:"2026-07-19",deep:90,rem:64,light:343,awake:6},
    {date:"2026-07-20",deep:98,rem:113,light:267,awake:26},
    {date:"2026-07-21",deep:224,rem:78,light:178,awake:2},
    {date:"2026-07-23",deep:91,rem:73,light:315,awake:8},
    {date:"2026-07-24",deep:83,rem:110,light:354,awake:5},
    {date:"2026-07-27",deep:71,rem:122,light:305,awake:7},
    {date:"2026-07-30",deep:64,rem:127,light:332,awake:3},
    {date:"2026-08-01",deep:87,rem:111,light:248,awake:1},
    {date:"2026-08-03",deep:137,rem:124,light:229,awake:6},
    {date:"2026-08-04",deep:97,rem:81,light:240,awake:12},
    {date:"2026-08-07",deep:155,rem:73,light:198,awake:7},
    {date:"2026-08-08",deep:77,rem:0,light:152,awake:25},
    {date:"2026-08-09",deep:30,rem:0,light:221,awake:15},
    {date:"2026-08-10",deep:65,rem:93,light:413,awake:5},
    {date:"2026-08-11",deep:80,rem:64,light:368,awake:12},
    {date:"2026-08-12",deep:52,rem:124,light:368,awake:18},
    {date:"2026-08-13",deep:104,rem:173,light:252,awake:12},
    {date:"2026-08-14",deep:173,rem:165,light:175,awake:0},
    {date:"2026-08-15",deep:66,rem:65,light:227,awake:20},
    {date:"2026-08-16",deep:129,rem:150,light:229,awake:3},
    {date:"2026-08-17",deep:100,rem:129,light:312,awake:8},
    {date:"2026-08-18",deep:120,rem:137,light:249,awake:1},
    {date:"2026-08-19",deep:148,rem:90,light:248,awake:14},
    {date:"2026-08-20",deep:52,rem:32,light:331,awake:8},
    {date:"2026-08-21",deep:55,rem:61,light:323,awake:34},
    {date:"2026-08-22",deep:59,rem:0,light:145,awake:12},
    {date:"2026-08-23",deep:115,rem:197,light:232,awake:0},
    {date:"2026-08-24",deep:106,rem:78,light:251,awake:0},
    {date:"2026-08-25",deep:81,rem:99,light:250,awake:9},
    {date:"2026-08-26",deep:93,rem:105,light:280,awake:5},
    {date:"2026-08-27",deep:93,rem:126,light:258,awake:6},
    {date:"2026-08-28",deep:133,rem:22,light:331,awake:50},
    {date:"2026-08-29",deep:80,rem:49,light:386,awake:7},
    {date:"2026-08-30",deep:90,rem:36,light:182,awake:0},
    {date:"2026-08-31",deep:108,rem:140,light:200,awake:8},
    {date:"2026-09-01",deep:122,rem:147,light:282,awake:0},
    {date:"2026-09-02",deep:183,rem:115,light:197,awake:8},
    {date:"2026-09-03",deep:32,rem:0,light:200,awake:99},
    {date:"2026-09-04",deep:103,rem:101,light:397,awake:0},
    {date:"2026-09-05",deep:54,rem:88,light:354,awake:4},
    {date:"2026-09-06",deep:77,rem:26,light:173,awake:7},
    {date:"2026-09-07",deep:189,rem:137,light:185,awake:1},
    {date:"2026-09-08",deep:181,rem:87,light:236,awake:6},
    {date:"2026-09-09",deep:115,rem:88,light:264,awake:7},
    {date:"2026-09-10",deep:137,rem:90,light:174,awake:8},
    {date:"2026-09-11",deep:154,rem:151,light:245,awake:1},
    {date:"2026-09-12",deep:142,rem:104,light:293,awake:12},
    {date:"2026-09-13",deep:66,rem:83,light:275,awake:6},
    {date:"2026-09-14",deep:123,rem:81,light:348,awake:5},
    {date:"2026-09-15",deep:89,rem:72,light:259,awake:10},
    {date:"2026-09-16",deep:129,rem:109,light:259,awake:2},
    {date:"2026-09-17",deep:97,rem:90,light:283,awake:1},
    {date:"2026-09-18",deep:114,rem:106,light:208,awake:1},
    {date:"2026-09-19",deep:76,rem:5,light:199,awake:66},
    {date:"2026-09-20",deep:165,rem:152,light:281,awake:2},
    {date:"2026-09-21",deep:61,rem:125,light:290,awake:2},
    {date:"2026-09-22",deep:122,rem:117,light:251,awake:6},
    {date:"2026-09-23",deep:78,rem:71,light:333,awake:2},
    {date:"2026-09-24",deep:142,rem:92,light:230,awake:15},
    {date:"2026-09-25",deep:120,rem:81,light:289,awake:5},
    {date:"2026-09-26",deep:62,rem:82,light:384,awake:5},
    {date:"2026-09-27",deep:205,rem:81,light:190,awake:18},
    {date:"2026-09-28",deep:162,rem:91,light:252,awake:11},
    {date:"2026-09-29",deep:100,rem:58,light:353,awake:15},
    {date:"2026-09-30",deep:121,rem:116,light:274,awake:1},
    {date:"2026-10-01",deep:132,rem:77,light:296,awake:0},
    {date:"2026-10-02",deep:58,rem:0,light:177,awake:32},
    {date:"2026-10-03",deep:73,rem:0,light:274,awake:62},
    {date:"2026-10-04",deep:204,rem:145,light:286,awake:17},
    {date:"2026-10-05",deep:95,rem:141,light:324,awake:1},
    {date:"2026-10-06",deep:132,rem:114,light:278,awake:14},
    {date:"2026-10-07",deep:121,rem:64,light:260,awake:11},
    {date:"2026-10-08",deep:73,rem:40,light:398,awake:1},
    {date:"2026-10-09",deep:141,rem:104,light:251,awake:4},
    {date:"2026-10-10",deep:61,rem:35,light:357,awake:10},
    {date:"2026-10-11",deep:125,rem:70,light:206,awake:0},
    {date:"2026-10-12",deep:101,rem:123,light:292,awake:1},
    {date:"2026-10-13",deep:116,rem:126,light:296,awake:12},
    {date:"2026-10-14",deep:99,rem:36,light:360,awake:18},
    {date:"2026-10-15",deep:28,rem:0,light:283,awake:50},
    {date:"2026-10-16",deep:43,rem:0,light:382,awake:12},
    {date:"2026-10-17",deep:65,rem:79,light:306,awake:2},
    {date:"2026-10-18",deep:52,rem:104,light:358,awake:15},
    {date:"2026-10-19",deep:101,rem:81,light:315,awake:0},
    {date:"2026-10-20",deep:131,rem:139,light:231,awake:6},
    {date:"2026-10-21",deep:113,rem:131,light:286,awake:0},
    {date:"2026-10-22",deep:106,rem:123,light:223,awake:1},
    {date:"2026-10-23",deep:142,rem:107,light:279,awake:1},
    {date:"2026-10-24",deep:44,rem:57,light:300,awake:12},
    {date:"2026-10-25",deep:57,rem:89,light:415,awake:0},
    {date:"2026-10-26",deep:107,rem:132,light:248,awake:1},
    {date:"2026-10-27",deep:158,rem:99,light:172,awake:1},
    {date:"2026-10-28",deep:103,rem:70,light:284,awake:15},
    {date:"2026-10-29",deep:95,rem:92,light:302,awake:8},
    {date:"2026-10-30",deep:90,rem:83,light:280,awake:14},
    {date:"2026-10-31",deep:88,rem:54,light:343,awake:17},
    {date:"2026-11-01",deep:91,rem:101,light:273,awake:2},
    {date:"2026-11-02",deep:90,rem:78,light:266,awake:6},
    {date:"2026-11-03",deep:108,rem:118,light:284,awake:3},
    {date:"2026-11-04",deep:137,rem:113,light:208,awake:10},
    {date:"2026-11-05",deep:94,rem:111,light:272,awake:2},
    {date:"2026-11-06",deep:161,rem:134,light:243,awake:2},
    {date:"2026-11-07",deep:106,rem:59,light:302,awake:45},
    {date:"2026-11-08",deep:160,rem:90,light:250,awake:36},
    {date:"2026-11-09",deep:88,rem:135,light:276,awake:4},
    {date:"2026-11-10",deep:61,rem:40,light:217,awake:0},
    {date:"2026-11-11",deep:231,rem:43,light:100,awake:7},
    {date:"2026-11-12",deep:175,rem:60,light:234,awake:2},
    {date:"2026-11-13",deep:165,rem:129,light:200,awake:3},
    {date:"2026-11-14",deep:175,rem:72,light:193,awake:5},
    {date:"2026-11-15",deep:115,rem:58,light:287,awake:0},
    {date:"2026-11-16",deep:58,rem:93,light:347,awake:4},
    {date:"2026-11-17",deep:171,rem:94,light:230,awake:3},
    {date:"2026-11-18",deep:171,rem:105,light:196,awake:6},
    {date:"2026-11-19",deep:113,rem:36,light:182,awake:12},
    {date:"2026-11-20",deep:200,rem:111,light:169,awake:1},
    {date:"2026-11-21",deep:85,rem:94,light:261,awake:0},
    {date:"2026-11-22",deep:223,rem:9,light:185,awake:5},
    {date:"2026-11-23",deep:188,rem:99,light:242,awake:8},
    {date:"2026-11-24",deep:201,rem:43,light:196,awake:18},
    {date:"2026-11-25",deep:113,rem:48,light:304,awake:26},
    {date:"2026-11-26",deep:178,rem:94,light:172,awake:6},
    {date:"2026-11-27",deep:181,rem:59,light:193,awake:0},
    {date:"2026-11-28",deep:115,rem:51,light:253,awake:3},
    {date:"2026-11-29",deep:150,rem:51,light:290,awake:22},
    {date:"2026-11-30",deep:115,rem:73,light:307,awake:4},
    {date:"2026-12-01",deep:96,rem:39,light:340,awake:17},
    {date:"2026-12-02",deep:142,rem:98,light:216,awake:0},
    {date:"2026-12-03",deep:83,rem:0,light:318,awake:21},
    {date:"2026-12-04",deep:0,rem:19,light:320,awake:7},
    {date:"2026-12-05",deep:145,rem:109,light:222,awake:10},
  ],
  // MyFitnessPal daily totals, written by mfp.py: kcal, grams of protein/carbs/
  // fat/fiber, and the calorie goal MFP had set for that day. One row per line,
  // 4-space indent; a day with nothing logged is absent, never zero-filled.
  nutrition: [
    {date:"2026-09-24",kcal:2182,protein:131,carbs:186,fat:104,fiber:24,goal:2074},
    {date:"2026-09-25",kcal:2185,protein:159,carbs:178,fat:94,fiber:27,goal:2074},
    {date:"2026-09-26",kcal:2536,protein:194,carbs:214,fat:97,fiber:32,goal:2074},
    {date:"2026-09-27",kcal:2092,protein:159,carbs:198,fat:62,fiber:25,goal:2074},
    {date:"2026-09-28",kcal:2738,protein:125,carbs:305,fat:106,fiber:27,goal:2074},
    {date:"2026-09-29",kcal:2112,protein:164,carbs:196,fat:53,fiber:28,goal:2074},
    {date:"2026-09-30",kcal:3393,protein:186,carbs:400,fat:112,fiber:44,goal:2074},
    {date:"2026-10-01",kcal:2586,protein:123,carbs:176,fat:129,fiber:16,goal:2074},
    {date:"2026-10-02",kcal:1402,protein:98,carbs:41,fat:91,fiber:6,goal:2074},
    {date:"2026-10-03",kcal:2628,protein:144,carbs:237,fat:125,fiber:28,goal:2074},
    {date:"2026-10-04",kcal:2280,protein:200,carbs:222,fat:68,fiber:30,goal:2074},
    {date:"2026-10-05",kcal:2497,protein:167,carbs:243,fat:95,fiber:34,goal:2074},
    {date:"2026-10-06",kcal:2873,protein:181,carbs:315,fat:117,fiber:42,goal:2099},
    {date:"2026-10-07",kcal:3033,protein:148,carbs:429,fat:89,fiber:57,goal:2099},
    {date:"2026-10-08",kcal:2743,protein:166,carbs:307,fat:98,fiber:27,goal:2099},
    {date:"2026-10-09",kcal:3302,protein:176,carbs:309,fat:118,fiber:39,goal:2099},
    {date:"2026-10-10",kcal:2406,protein:194,carbs:214,fat:83,fiber:31,goal:2099},
    {date:"2026-10-11",kcal:3408,protein:161,carbs:482,fat:91,fiber:40,goal:2099},
    {date:"2026-10-12",kcal:2660,protein:198,carbs:196,fat:135,fiber:25,goal:2099},
    {date:"2026-10-13",kcal:2665,protein:157,carbs:299,fat:95,fiber:50,goal:2099},
    {date:"2026-11-11",kcal:2186,protein:168,carbs:179,fat:91,fiber:21,goal:2099},
    {date:"2026-11-12",kcal:2476,protein:168,carbs:233,fat:97,fiber:29,goal:2099},
    {date:"2026-11-13",kcal:1674,protein:112,carbs:126,fat:83,fiber:17,goal:2099},
    {date:"2026-11-14",kcal:2162,protein:165,carbs:268,fat:61,fiber:46,goal:2099},
    {date:"2026-11-15",kcal:2701,protein:173,carbs:269,fat:99,fiber:29,goal:2099},
    {date:"2026-11-16",kcal:2411,protein:158,carbs:240,fat:104,fiber:29,goal:2099},
    {date:"2026-11-17",kcal:2495,protein:173,carbs:244,fat:95,fiber:28,goal:2099},
    {date:"2026-11-18",kcal:2410,protein:179,carbs:251,fat:80,fiber:23,goal:2099},
    {date:"2026-11-19",kcal:2301,protein:162,carbs:221,fat:86,fiber:21,goal:2099},
    {date:"2026-11-20",kcal:2532,protein:153,carbs:307,fat:75,fiber:30,goal:2099},
    {date:"2026-11-21",kcal:2624,protein:154,carbs:297,fat:93,fiber:47,goal:2784},
    {date:"2026-11-22",kcal:3053,protein:206,carbs:328,fat:105,fiber:23,goal:2956},
    {date:"2026-11-23",kcal:1703,protein:150,carbs:176,fat:43,fiber:17,goal:2272},
    {date:"2026-11-24",kcal:2392,protein:177,carbs:305,fat:30,fiber:32,goal:2636},
    {date:"2026-11-25",kcal:2629,protein:192,carbs:265,fat:71,fiber:32,goal:2844},
    {date:"2026-11-26",kcal:1898,protein:157,carbs:199,fat:40,fiber:16,goal:2228},
    {date:"2026-11-27",kcal:2776,protein:184,carbs:423,fat:41,fiber:26,goal:2756},
    {date:"2026-11-28",kcal:2733,protein:189,carbs:255,fat:88,fiber:41,goal:2260},
    {date:"2026-11-29",kcal:2673,protein:200,carbs:340,fat:54,fiber:40,goal:3048},
    {date:"2026-11-30",kcal:2676,protein:218,carbs:137,fat:63,fiber:14,goal:2148},
    {date:"2026-12-01",kcal:2289,protein:177,carbs:244,fat:64,fiber:17,goal:3148},
    {date:"2026-12-02",kcal:1398,protein:45,carbs:219,fat:36,fiber:10,goal:2744},
    {date:"2026-12-03",kcal:2077,protein:146,carbs:279,fat:22,fiber:22,goal:2520},
    {date:"2026-12-04",kcal:1754,protein:130,carbs:144,fat:80,fiber:26,goal:2272},
  ],
  // Body composition from Garmin, written by body.py: the last reading of each
  // day that carries body fat. kg, fat %, BMI, water %, muscle and bone in kg;
  // fields the scale did not send are null. Readings reach Garmin from the
  // Renpho scale via Apple Health -> Shortcut -> auth.simas.fit/body. One row
  // per line, 4-space indent, machine-written: do not reformat.
  body: [
    {date:"2026-10-05",kg:76.2,fat:15.1,bmi:24.6,water:null,muscle:null,bone:null},
    {date:"2026-10-06",kg:76.4,fat:15.2,bmi:24.7,water:null,muscle:null,bone:null},
    {date:"2026-10-07",kg:76.8,fat:15.3,bmi:24.8,water:null,muscle:null,bone:null},
    {date:"2026-10-08",kg:76.8,fat:15.3,bmi:24.8,water:null,muscle:null,bone:null},
    {date:"2026-10-09",kg:76.8,fat:15.2,bmi:24.8,water:null,muscle:null,bone:null},
    {date:"2026-10-12",kg:76.2,fat:15.1,bmi:24.6,water:null,muscle:null,bone:null},
    {date:"2026-10-14",kg:76.6,fat:15.2,bmi:24.7,water:null,muscle:null,bone:null},
    {date:"2026-11-01",kg:77.9,fat:15.6,bmi:25.1,water:null,muscle:null,bone:null},
    {date:"2026-11-18",kg:76.3,fat:15.1,bmi:24.6,water:null,muscle:null,bone:null},
    {date:"2026-11-23",kg:76.3,fat:15.1,bmi:24.6,water:null,muscle:null,bone:null},
    {date:"2026-12-05",kg:76.0,fat:15.1,bmi:24.6,water:null,muscle:null,bone:null},
  ],
};

// ── Hyrox sessions data ───────────────────────────────────────────────────────
// HYROX_DATA holds every Hyrox session: races, sims, and group sessions.
// Keys are Garmin activity IDs (numeric strings) for auto-fetched sessions,
// or "manual-<date>-<slug>" for entries you added by hand.
//
// update.py auto-fills date, name, type, totalTime, avgHR, maxHR, description,
// photos, and laps[] (with role:"run"|"station"|"warmup"|"cooldown") whenever
// an activity name contains "hyrox", "race simulation", or similar Hyrox markers.
//
// Manual fields (NOT touched by update.py once set):
//   estimateMin    — projected race finish ("70–75"); set to null after racing
//   stationNames   — { lap_index: "Ski Erg", ... } map; assign names to station laps
//                    to enable per-station trend comparison across sessions
//   notes          — your free-text notes about prescribed workout, conditions, etc.
//
// On a clean Hyrox sim, laps map 1:1: [run, station, run, station, ...]
// On a race, expect 17 laps (8 runs + 8 stations + 1 final). On a group session,
// it's whatever the coach prescribed — assign stationNames per-session.
const HYROX_DATA = {
"22890762209": {
    date:"2026-05-15", name:"Hyrox group ", type:"group",
    totalTime:3407, avgHR:120, maxHR:165,
    description:``,
    photos:[],
    laps:[{i:1,t:1325,avgHr:95,maxHr:140,dist:705,role:"run"},{i:2,t:203,avgHr:136,maxHr:154,dist:197,role:"station"},{i:3,t:371,avgHr:146,maxHr:163,dist:275,role:"station"},{i:4,t:116,avgHr:114,maxHr:154,dist:41,role:"station"},{i:5,t:575,avgHr:143,maxHr:165,dist:922,role:"run"},{i:6,t:128,avgHr:111,maxHr:150,dist:34,role:"station"},{i:7,t:554,avgHr:137,maxHr:151,dist:280,role:"station"},{i:8,t:135,avgHr:120,maxHr:148,dist:130,role:"station"}],
  },
"manual-2026-05-16-baseline": {
    date:"2026-05-16", name:"Hyrox weekend track (Baseline)", type:"sim",
    totalTime:3316, avgHR:161, maxHR:171,
    description:`First baseline Hyrox-style session. Small Ball substituted for Ski Erg.`,
    photos:[],
    laps:[
      {i:1,t:241,role:"run"},  {i:2,t:326,avgHr:158,role:"station"},
      {i:3,t:254,role:"run"},  {i:4,t:75, avgHr:159,role:"station"},
      {i:5,t:253,role:"run"},  {i:6,t:83, avgHr:155,role:"station"},
      {i:7,t:256,role:"run"},  {i:8,t:186,avgHr:159,role:"station"},
      {i:9,t:267,role:"run"},  {i:10,t:71, avgHr:162,role:"station"},
      {i:11,t:265,role:"run"}, {i:12,t:286,avgHr:154,role:"station"},
      {i:13,t:270,role:"run"}, {i:14,t:234,avgHr:159,role:"station"},
      {i:15,t:251,role:"run"},
    ],
    // Manual annotations preserved across update.py runs:
    estimateMin: "70–75",
    stationNames: {
      2: "Small Ball ×150",
      4: "Sled Push 50 m",
      6: "Sled Pull 50 m",
      8: "Burpee Broad Jump 80 m",
      10: "Farmer Walk 160 m",
      12: "Lunges 100 m",
      14: "Wall Balls 100 × 6 kg",
    },
    notes:"Sub for Ski Erg; Farmer/Lunges with 24kg; Wall balls 6kg. First baseline.",
  },
"22897588795": {
    date:"2026-05-16", name:"Hyrox weekend track", type:null,
    totalTime:4840, avgHR:144, maxHR:171,
    description:``,
    photos:[],
    laps:[{i:1,t:1516,avgHr:109,maxHr:142,dist:2051,role:"warmup"},{i:2,t:241,avgHr:155,maxHr:165,dist:1001,role:"run"},{i:3,t:326,avgHr:158,maxHr:163,dist:59,role:"station"},{i:4,t:254,avgHr:164,maxHr:170,dist:992,role:"run"},{i:5,t:75,avgHr:159,maxHr:165,dist:51,role:"station"},{i:6,t:252,avgHr:163,maxHr:167,dist:961,role:"run"},{i:7,t:83,avgHr:155,maxHr:162,dist:119,role:"station"},{i:8,t:256,avgHr:163,maxHr:167,dist:1021,role:"run"},{i:9,t:186,avgHr:159,maxHr:167,dist:57,role:"station"},{i:10,t:267,avgHr:165,maxHr:171,dist:1053,role:"run"},{i:11,t:71,avgHr:162,maxHr:171,dist:187,role:"station"},{i:12,t:265,avgHr:164,maxHr:170,dist:1047,role:"run"},{i:13,t:286,avgHr:154,maxHr:164,dist:123,role:"station"},{i:14,t:270,avgHr:161,maxHr:169,dist:947,role:"run"},{i:15,t:234,avgHr:159,maxHr:166,dist:219,role:"station"},{i:16,t:3,avgHr:163,maxHr:166,dist:4,role:"station"},{i:17,t:251,avgHr:165,maxHr:169,dist:955,role:"run"},{i:18,t:5,avgHr:169,maxHr:170,dist:21,role:"station"}],
  },
"22927038722": {
    date:"2026-05-18", name:"Hyrox group", type:"group",
    totalTime:3100, avgHR:138, maxHR:173,
    description:`Warmup
[40 Push ups + 500m run] x2
2min rest
[50 ball slams + 25 BBJ] x2
2min rest
[45m sled push + 450m row] x2
100 WB`,
    photos:[],
    laps:[{i:1,t:879,avgHr:115,maxHr:145,dist:1178,role:"run"},{i:2,t:566,avgHr:135,maxHr:169,dist:1001,role:"run"},{i:3,t:119,avgHr:120,maxHr:169,dist:130,role:"station"},{i:4,t:570,avgHr:156,maxHr:169,dist:162,role:"station"},{i:5,t:123,avgHr:139,maxHr:169,dist:97,role:"station"},{i:6,t:602,avgHr:150,maxHr:167,dist:283,role:"station"},{i:7,t:238,avgHr:165,maxHr:173,dist:191,role:"station"},{i:8,t:1,avgHr:173,maxHr:173,dist:2,role:"station"}],
  },
"22949451743": {
    date:"2026-05-20", name:"Hyrox group", type:"group",
    totalTime:2632, avgHR:141, maxHR:171,
    description:``,
    photos:[],
    laps:[{i:1,t:446,avgHr:123,maxHr:143,dist:465,role:"station"},{i:2,t:81,avgHr:107,maxHr:127,dist:20,role:"station"},{i:3,t:565,avgHr:154,maxHr:169,dist:346,role:"station"},{i:4,t:121,avgHr:121,maxHr:160,dist:58,role:"station"},{i:5,t:563,avgHr:146,maxHr:171,dist:1010,role:"run"},{i:6,t:697,avgHr:149,maxHr:170,dist:296,role:"station"},{i:7,t:22,avgHr:158,maxHr:160,dist:15,role:"station"},{i:8,t:136,avgHr:128,maxHr:152,dist:49,role:"station"}],
  },
"22990829019": {
    date:"2026-05-24", name:"Hyrox sim 800m runs", type:"sim",
    totalTime:3850, avgHR:156, maxHR:170,
    description:``,
    photos:[],
    laps:[{i:1,t:231,avgHr:145,maxHr:156,dist:767,role:"run"},{i:2,t:254,avgHr:148,maxHr:154,dist:72,role:"station"},{i:3,t:214,avgHr:159,maxHr:166,dist:719,role:"run"},{i:4,t:157,avgHr:151,maxHr:164,dist:49,role:"station"},{i:5,t:225,avgHr:158,maxHr:167,dist:738,role:"run"},{i:6,t:236,avgHr:159,maxHr:165,dist:179,role:"station"},{i:7,t:231,avgHr:162,maxHr:168,dist:739,role:"run"},{i:8,t:163,avgHr:162,maxHr:166,dist:20,role:"station"},{i:9,t:124,avgHr:136,maxHr:166,dist:44,role:"station"},{i:10,t:222,avgHr:157,maxHr:169,dist:749,role:"run"},{i:11,t:286,avgHr:155,maxHr:163,dist:152,role:"station"},{i:12,t:250,avgHr:162,maxHr:165,dist:738,role:"run"},{i:13,t:147,avgHr:159,maxHr:165,dist:299,role:"station"},{i:14,t:237,avgHr:161,maxHr:165,dist:734,role:"run"},{i:15,t:337,avgHr:152,maxHr:164,dist:201,role:"station"},{i:16,t:235,avgHr:162,maxHr:170,dist:724,role:"run"},{i:17,t:302,avgHr:160,maxHr:169,dist:319,role:"station"}],
  },
"23064789093": {
    date:"2026-05-30", name:"Hyrox race Riga 1:14:56", type:"race",
    totalTime:4506, avgHR:161, maxHR:177,
    description:``,
    photos:[],
    laps:[{i:1,t:330,avgHr:162,maxHr:170,dist:1234,role:"run"},{i:2,t:322,avgHr:167,maxHr:171,dist:223,role:"station"},{i:3,t:272,avgHr:165,maxHr:169,dist:977,role:"run"},{i:4,t:156,avgHr:166,maxHr:175,dist:153,role:"station"},{i:5,t:302,avgHr:165,maxHr:175,dist:1008,role:"run"},{i:6,t:269,avgHr:170,maxHr:177,dist:231,role:"station"},{i:7,t:276,avgHr:165,maxHr:170,dist:948,role:"run"},{i:8,t:381,avgHr:161,maxHr:170,dist:92,role:"station"},{i:9,t:316,avgHr:156,maxHr:163,dist:991,role:"run"},{i:10,t:294,avgHr:152,maxHr:160,dist:165,role:"station"},{i:11,t:303,avgHr:156,maxHr:162,dist:969,role:"run"},{i:12,t:17,avgHr:153,maxHr:155,dist:25,role:"station"},{i:13,t:134,avgHr:160,maxHr:170,dist:265,role:"station"},{i:14,t:287,avgHr:157,maxHr:161,dist:966,role:"run"},{i:15,t:327,avgHr:158,maxHr:165,dist:299,role:"station"},{i:16,t:266,avgHr:159,maxHr:162,dist:895,role:"run"},{i:17,t:252,avgHr:162,maxHr:174,dist:287,role:"station"},{i:18,t:4,avgHr:172,maxHr:173,dist:19,role:"station"}],
      stationNames: {
    2:"Ski Erg 1000 m", 4:"Sled Push 50 m", 6:"Sled Pull 50 m",
    8:"Burpee Broad Jump 80 m", 10:"Row 1000 m", 12:"Farmers Carry 200 m",
    15:"Sandbag Lunge 100 m", 17:"Wall Balls 100",
  },
    official: {
    finishTime: 4496,                       // 74:56
    roxzone: { time: 318, rank: 355 },      // 5:18
    runs: [
      { time: 327, rank: 296 },   // R1 5:27
      { time: 273, rank: 200 },   // R2 4:33
      { time: 282, rank: 151 },   // R3 4:42
      { time: 277, rank: 142 },   // R4 4:37
      { time: 309, rank: 298 },   // R5 5:09
      { time: 303, rank: 278 },   // R6 5:03
      { time: 289, rank: 227 },   // R7 4:49
      { time: 270, rank: 158 },   // R8 4:30
    ],
    stations: [
      { name: "Ski Erg 1000 m",        time: 279, rank: 535 },  // 4:39
      { name: "Sled Push 50 m",        time: 136, rank: 124 },  // 2:16
      { name: "Sled Pull 50 m",        time: 248, rank: 358 },  // 4:08
      { name: "Burpee Broad Jump 80 m",time: 321, rank: 393 },  // 5:21
      { name: "Row 1000 m",            time: 283, rank: 447 },  // 4:43
      { name: "Farmers Carry 200 m",   time: 88,  rank: 27  },  // 1:28
      { name: "Sandbag Lunge 100 m",   time: 254, rank: 173 },  // 4:14
      { name: "Wall Balls 100",        time: 246, rank: 37  },  // 4:06
    ],
  },
  },
"23140613577": {
    date:"2026-06-05", name:"Hyrox group ", type:"group",
    totalTime:2706, avgHR:137, maxHR:167,
    description:``,
    photos:[],
    laps:[{i:1,t:390,avgHr:117,maxHr:139,dist:381,role:"station"},{i:2,t:580,avgHr:151,maxHr:167,dist:565,role:"run"},{i:3,t:151,avgHr:118,maxHr:163,dist:66,role:"station"},{i:4,t:545,avgHr:148,maxHr:167,dist:1012,role:"run"},{i:5,t:124,avgHr:119,maxHr:167,dist:60,role:"station"},{i:6,t:559,avgHr:132,maxHr:153,dist:312,role:"station"},{i:7,t:88,avgHr:119,maxHr:131,dist:37,role:"station"},{i:8,t:270,avgHr:151,maxHr:164,dist:252,role:"station"}],
  },
"23201427511": {
    date:"2026-06-10", name:"Hyrox group", type:"group",
    totalTime:2736, avgHR:136, maxHR:168,
    description:``,
    photos:[],
    laps:[{i:1,t:698,avgHr:110,maxHr:140,dist:585,role:"run"},{i:2,t:567,avgHr:152,maxHr:168,dist:1055,role:"run"},{i:3,t:683,avgHr:140,maxHr:165,dist:269,role:"station"},{i:4,t:703,avgHr:146,maxHr:165,dist:331,role:"station"},{i:5,t:85,avgHr:128,maxHr:160,dist:101,role:"station"}],
  },
"23259452744": {
    date:"2026-06-15", name:"Hyrox group", type:"group",
    totalTime:2801, avgHR:135, maxHR:167,
    description:``,
    photos:[],
    laps:[{i:1,t:471,avgHr:111,maxHr:137,dist:522,role:"run"},{i:2,t:572,avgHr:125,maxHr:165,dist:936,role:"run"},{i:3,t:263,avgHr:128,maxHr:164,dist:136,role:"station"},{i:4,t:282,avgHr:146,maxHr:155,dist:202,role:"station"},{i:5,t:145,avgHr:146,maxHr:158,dist:53,role:"station"},{i:6,t:146,avgHr:120,maxHr:158,dist:57,role:"station"},{i:7,t:266,avgHr:156,maxHr:167,dist:127,role:"station"},{i:8,t:127,avgHr:151,maxHr:159,dist:49,role:"station"},{i:9,t:165,avgHr:155,maxHr:165,dist:57,role:"station"},{i:10,t:364,avgHr:147,maxHr:167,dist:282,role:"station"}],
  },
"23284660742": {
    date:"2026-06-17", name:"Hyrox group ", type:"group",
    totalTime:2536, avgHR:118, maxHR:159,
    description:``,
    photos:[],
    laps:[{i:1,t:584,avgHr:100,maxHr:122,dist:498,role:"station"},{i:2,t:565,avgHr:112,maxHr:154,dist:852,role:"run"},{i:3,t:120,avgHr:100,maxHr:151,dist:39,role:"station"},{i:4,t:548,avgHr:134,maxHr:157,dist:256,role:"station"},{i:5,t:146,avgHr:111,maxHr:155,dist:66,role:"station"},{i:6,t:573,avgHr:133,maxHr:159,dist:164,role:"station"}],
  },
"23307246989": {
    date:"2026-06-19", name:"Hyrox group ", type:"group",
    totalTime:2766, avgHR:132, maxHR:169,
    description:``,
    photos:[],
    laps:[{i:1,t:701,avgHr:104,maxHr:132,dist:637,role:"run"},{i:2,t:558,avgHr:150,maxHr:165,dist:339,role:"station"},{i:3,t:129,avgHr:107,maxHr:157,dist:25,role:"station"},{i:4,t:539,avgHr:154,maxHr:169,dist:1178,role:"run"},{i:5,t:422,avgHr:126,maxHr:167,dist:241,role:"station"},{i:6,t:287,avgHr:134,maxHr:157,dist:124,role:"station"},{i:7,t:130,avgHr:152,maxHr:161,dist:31,role:"station"}],
  },
"23716186911": {
    date:"2026-07-24", name:"Hyrox group ", type:"group",
    totalTime:2456, avgHR:130, maxHR:172,
    description:``,
    photos:[],
    laps:[{i:1,t:320,avgHr:93,maxHr:112,dist:110,role:"station"},{i:2,t:571,avgHr:138,maxHr:172,dist:1202,role:"run"},{i:3,t:688,avgHr:128,maxHr:170,dist:186,role:"station"},{i:4,t:701,avgHr:145,maxHr:166,dist:430,role:"station"},{i:5,t:176,avgHr:119,maxHr:161,dist:14,role:"station"}],
  },
"23752567198": {
    date:"2026-07-27", name:"Hyrox group ", type:"group",
    totalTime:2308, avgHR:145, maxHR:170,
    description:`Row 1:58, skiErg 1:56`,
    photos:[],
    laps:[{i:1,t:307,avgHr:123,maxHr:153,dist:269,role:"station"},{i:2,t:417,avgHr:151,maxHr:170,dist:161,role:"station"},{i:3,t:141,avgHr:153,maxHr:169,dist:69,role:"station"},{i:4,t:124,avgHr:119,maxHr:153,dist:58,role:"station"},{i:5,t:146,avgHr:147,maxHr:161,dist:82,role:"station"},{i:6,t:428,avgHr:159,maxHr:169,dist:1030,role:"run"},{i:7,t:124,avgHr:121,maxHr:168,dist:73,role:"station"},{i:8,t:570,avgHr:150,maxHr:166,dist:165,role:"station"},{i:9,t:50,avgHr:149,maxHr:164,dist:22,role:"station"}],
  },
"23777920563": {
    date:"2026-07-29", name:"Hyrox group ", type:"group",
    totalTime:2849, avgHR:138, maxHR:175,
    description:`1km ski, row, run + sled push, trusters, burpees + 100WB`,
    photos:[],
    laps:[{i:1,t:563,avgHr:107,maxHr:129,dist:582,role:"run"},{i:2,t:130,avgHr:139,maxHr:158,dist:89,role:"station"},{i:3,t:16,avgHr:153,maxHr:156,dist:2,role:"station"},{i:4,t:414,avgHr:156,maxHr:168,dist:899,role:"run"},{i:5,t:426,avgHr:132,maxHr:167,dist:399,role:"station"},{i:6,t:125,avgHr:149,maxHr:154,dist:290,role:"station"},{i:7,t:139,avgHr:138,maxHr:152,dist:56,role:"station"},{i:8,t:685,avgHr:147,maxHr:167,dist:271,role:"station"},{i:9,t:264,avgHr:157,maxHr:175,dist:240,role:"station"},{i:10,t:89,avgHr:137,maxHr:171,dist:51,role:"station"}],
  },
"24039256230": {
    date:"2026-08-19", name:"Hyrox Full Simulation", type:"sim",
    totalTime:4256, avgHR:159, maxHR:176,
    description:``,
    photos:[],
    laps:[{i:1,t:272,avgHr:150,maxHr:165,dist:921,role:"run"},{i:2,t:247,avgHr:165,maxHr:169,dist:145,role:"station"},{i:3,t:286,avgHr:166,maxHr:170,dist:880,role:"run"},{i:4,t:136,avgHr:155,maxHr:170,dist:52,role:"station"},{i:5,t:310,avgHr:162,maxHr:167,dist:886,role:"run"},{i:6,t:192,avgHr:160,maxHr:165,dist:99,role:"station"},{i:7,t:327,avgHr:160,maxHr:166,dist:859,role:"run"},{i:8,t:261,avgHr:159,maxHr:164,dist:29,role:"station"},{i:9,t:355,avgHr:159,maxHr:163,dist:890,role:"run"},{i:10,t:263,avgHr:154,maxHr:162,dist:186,role:"station"},{i:11,t:343,avgHr:156,maxHr:161,dist:895,role:"run"},{i:12,t:197,avgHr:144,maxHr:160,dist:323,role:"station"},{i:13,t:325,avgHr:156,maxHr:162,dist:926,role:"run"},{i:14,t:225,avgHr:155,maxHr:160,dist:193,role:"station"},{i:15,t:300,avgHr:164,maxHr:170,dist:888,role:"run"},{i:16,t:216,avgHr:170,maxHr:176,dist:265,role:"station"}],
  },
"24099401031": {
    date:"2026-08-24", name:"Hyrox circle", type:null,
    totalTime:2582, avgHR:139, maxHR:175,
    description:``,
    photos:[],
    laps:[{i:1,t:517,avgHr:115,maxHr:137,dist:520,role:"run"},{i:2,t:539,avgHr:136,maxHr:154,dist:320,role:"station"},{i:3,t:706,avgHr:144,maxHr:172,dist:1006,role:"run"},{i:4,t:128,avgHr:124,maxHr:157,dist:103,role:"station"},{i:5,t:583,avgHr:160,maxHr:175,dist:999,role:"run"},{i:6,t:102,avgHr:148,maxHr:168,dist:5,role:"station"},{i:7,t:7,avgHr:137,maxHr:138,role:"station"}],
  },
"24159641679": {
    date:"2026-08-29", name:"Hyrox: 4 runs + skierg, sled push, sled pull", type:null,
    totalTime:1820, avgHR:162, maxHR:174,
    description:``,
    photos:[],
    laps:[{i:1,t:274,avgHr:152,maxHr:168,dist:944,role:"run"},{i:2,t:250,avgHr:163,maxHr:168,dist:319,role:"station"},{i:3,t:288,avgHr:168,maxHr:173,dist:929,role:"run"},{i:4,t:146,avgHr:152,maxHr:173,dist:76,role:"station"},{i:5,t:295,avgHr:166,maxHr:173,dist:926,role:"run"},{i:6,t:222,avgHr:162,maxHr:174,dist:107,role:"station"},{i:7,t:328,avgHr:165,maxHr:174,dist:913,role:"run"},{i:8,t:17,avgHr:171,maxHr:174,dist:26,role:"station"}],
  },
"24186161221": {
    date:"2026-08-31", name:"Hyrox circle", type:null,
    totalTime:2539, avgHR:137, maxHR:173,
    description:``,
    photos:[],
    laps:[{i:1,t:598,avgHr:102,maxHr:133,dist:610,role:"run"},{i:2,t:128,avgHr:133,maxHr:154,dist:79,role:"station"},{i:3,t:16,avgHr:148,maxHr:151,dist:4,role:"station"},{i:4,t:126,avgHr:154,maxHr:164,dist:393,role:"station"},{i:5,t:18,avgHr:157,maxHr:163,dist:5,role:"station"},{i:6,t:133,avgHr:152,maxHr:164,dist:62,role:"station"},{i:7,t:19,avgHr:156,maxHr:162,dist:8,role:"station"},{i:8,t:124,avgHr:159,maxHr:170,dist:398,role:"station"},{i:9,t:127,avgHr:118,maxHr:170,dist:35,role:"station"},{i:10,t:561,avgHr:158,maxHr:173,dist:308,role:"station"},{i:11,t:408,avgHr:141,maxHr:163,dist:330,role:"station"},{i:12,t:130,avgHr:151,maxHr:159,dist:7,role:"station"},{i:13,t:149,avgHr:153,maxHr:163,dist:313,role:"station"}],
  },
"24244349642": {
    date:"2026-09-05", name:"HYROX ATHENS - 1:09:23", type:null,
    totalTime:4163, avgHR:151, maxHR:177,
    description:`HYROX ATHENS — 1:09:23. Target 1:10:00 beaten by 37s, and 5:33 faster than Riga (1:14:56).
#86 of 591 overall (top 14.6%) · #17 in 35-39.

SPLITS (official)
Running  35:12 — #164, top 27.7%
Stations 28:32 — #57, top 9.6%
Roxzone  05:47 — #117, top 19.8%

Runs: 5:09 / 4:15 / 4:23 / 4:18 / 4:24 / 4:19 / 4:14 / 4:10
R1 carries the corral walk-up; R2-R8 averaged 4:18. Zero fade — R8 was the fastest run of the day and the best ranked (#63, top 11%). Rank climbed almost every run from #257 on R1.

Stations, by field position:
Farmers Carry 1:30 (#12, top 2%) · Wall Balls 4:27 (#65, top 11.2%) · Row 4:20 (#67, top 11.4%) · Burpee BJ 3:51 (#83, top 14%) · Sled Push 2:26 (#89, top 15.1%) · Sandbag Lunge 3:49 (#89, top 15.2%) · Sled Pull 3:51 (#110, top 18.6%) · Ski Erg 4:18 (#176, top 29.8%)

VS THE PLAN
Runs 1:36 under the 36:48 budget. Stations within 2s of the 28:30 budget. Roxzone 1:25 over.

VS RIGA
Runs -3:38 · Stations -2:23 · Roxzone +0:29. Burpee broad jump was the biggest single win, 5:21 to 3:51.

TAKEAWAYS
1. Ski erg is the weakest element of the race (top 29.8%) and the biggest gap between tested and raced — the 1000m TT in July was 3:54, the plan asked 4:08, the race gave 4:18.
2. Running is the weakest block against this field (top 27.7%) despite being the biggest gain vs Riga.
3. Roxzone is the cheapest time on the board: the exits after row, farmers and lunges cost ~50s.
4. Farmers carry at top 2% and the stations block at top 9.6% are the assets to protect.

Note on the file: a mis-pressed lap merged R1 with the ski erg and left a 7s ghost lap, so the watch laps do not line up with the official splits. The official splits above are the source of truth.`,
    photos:[],
    laps:[{i:1,t:599,avgHr:154,maxHr:169,dist:1660,role:"warmup"},{i:2,t:7,avgHr:168,maxHr:168,role:"station"},{i:3,t:294,avgHr:169,maxHr:177,dist:981,role:"run"},{i:4,t:126,avgHr:128,maxHr:164,dist:16,role:"station"},{i:5,t:317,avgHr:148,maxHr:165,dist:1011,role:"run"},{i:6,t:222,avgHr:125,maxHr:162,dist:68,role:"station"},{i:7,t:300,avgHr:151,maxHr:164,dist:981,role:"run"},{i:8,t:233,avgHr:119,maxHr:159,dist:12,role:"station"},{i:9,t:285,avgHr:153,maxHr:167,dist:916,role:"run"},{i:10,t:251,avgHr:159,maxHr:164,dist:39,role:"station"},{i:11,t:310,avgHr:164,maxHr:175,dist:992,role:"run"},{i:12,t:107,avgHr:161,maxHr:169,dist:203,role:"station"},{i:13,t:301,avgHr:166,maxHr:176,dist:918,role:"run"},{i:14,t:255,avgHr:162,maxHr:167,dist:65,role:"station"},{i:15,t:300,avgHr:168,maxHr:175,dist:1023,role:"run"},{i:16,t:256,avgHr:112,maxHr:164,dist:102,role:"station"}],
      notes: `HYROX ATHENS — 1:09:23. Target 1:10:00 beaten by 37s; 5:33 faster than Riga (1:14:56). 86th overall, 17th in 35-39.

Runs 35:07 (Riga 38:50) — the whole plan was built on 8×4:36 and R2–R8 averaged 4:17 (4:23 including R1, which carries the corral walk-up). Zero fade: R8 (4:10) was the fastest split of the day.
Stations 28:29 (Riga 30:55) — landed within 1s of the 28:30 budget. Burpee broad jump was the single biggest win: 5:21 → 3:50.
Roxzone 5:47 (Riga ~5:11) — the one regression, and 1:25 over the 4:22 plan. Transitions after row (0:40), farmers (0:46) and lunges (1:04) are where it went.
Wall balls 4:27 vs 4:06 in Riga (+21s) and sled push 2:26 vs 2:16 (+10s) — the price paid for the faster running.

Against the field (591 finishers): overall #86, top 14.6%. Stations #57, top 9.6% — the strength. Roxzone #117, top 19.8%. Running #164, top 27.7% — the weakest block, which inverts the read from the clock alone. Run rank climbs all race: R1 #257 (top 43.8%) to R8 #63 (top 11%).

Stations by field position: Farmers Carry #12 (top 2%) — elite. Wall Balls #65 (11.2%), Row #67 (11.4%), Burpee Broad Jump #83 (14%), Sled Push #89 (15.1%), Sandbag Lunge #89 (15.2%), Sled Pull #110 (18.6%), Ski Erg #176 (29.8%). The ski erg is the weakest element of the entire race — behind even the running block — and the block's top 9.6% hides it.

Ski erg is also the biggest gap between tested and raced: 1000m TT on Jul 28 was 3:54, the plan asked 4:08, the race gave 4:18.

Watch: originally recorded 1:10:07 because it ran 44s past the line; trimmed in Garmin, so the activity now ends exactly on 1:09:23. A mis-press still merges R1 with the ski erg and leaves a 7s ghost lap, so official splits remain the source of truth and the recording is used only for heart rate on R2–R8.`,
    official: {
    // Source: official HYROX race replay (Athens, Sat 5 Sep 2026, bib 112006).
    // Athens published no per-split ranks, only the two overall ones.
    finishTime: 4163,                       // 1:09:23 — target was 1:10:00
    // The watch originally recorded 4207s (1:10:07) because it was left running
    // 44s past the line. That has since been trimmed in Garmin and the activity
    // now ends exactly on 4163s, so there is no recordedTime to disclose — the
    // recording and the official finish agree. Kept as history, not as data.
    overallRank: 86, agRank: 17, ageGroup: "35-39", bib: "112006",
    division: "HYROX — Saturday", venue: "Metropolitan Expo, Athens",
    roxzone: { time: 347, rank: 117 },      // 5:47
    // Where the result sits in the field, from the HYROX app's Metrics tab.
    // `top` is the app's own displayed percentile — it differs by a few tenths
    // from rank/size (HYROX's tie handling), so it is stored, not recomputed.
    // NOTE: running + stations + roxzone = 4171s against a 4163s finish. HYROX
    // rounds every split independently and the 8s is that rounding, not a gap
    // in the race. Riga's published splits are 7s over its finish the same way.
    field: {
      size: 591,
      overall:  { rank: 86,  top: 14.6 },
      running:  { rank: 164, top: 27.7, time: 2112 },  // 35:12
      stations: { rank: 57,  top:  9.6, time: 1712 },  // 28:32 — "Functional"
      roxzone:  { rank: 117, top: 19.8, time:  347 },  // 5:47
    },
    // Lap reconstruction. Cumulative lap times land on the official replay
    // markers to within seconds, so the watch data IS usable once remapped:
    //   lap 1  = R1 + roxzone + Ski Erg, merged (309+34+257 = 600s vs 599 recorded)
    //   lap 2  = 7s ghost lap from the mis-press
    //   laps 3,5,7,9,11,13,15  = R2…R8, each including its roxzone
    //   laps 4,6,8,10,12,14,16 = Sled Push … Wall Balls
    //   lap 16 was 44s long over; the trim cut it to 256s, and it is the only
    //     lap the trim touched, so this mapping still holds
    // Runs are mapped. Stations are deliberately NOT: this trace is wrist
    // optical, and it drops out on the grip-heavy stations (sled push 128,
    // sled pull 125, burpee 119, wall balls 109 bpm are artifacts, not efforts
    // — Riga's chest strap never read below 152 at any station).
    lapAlign: { runs: [null, 3, 5, 7, 9, 11, 13, 15] },
    // Times and ranks from the HYROX app's Metrics tab, which is the published
    // per-split result. They sit within 1s of what the race-replay PDF implies
    // (HYROX rounds each split independently), and the app carries the ranks,
    // so the app wins where they differ.
    runs: [
      { time: 309, rank: 257, top: 43.8 },   // R1 5:09 — includes the start corral walk-up
      { time: 255, rank: 179, top: 30.8 },   // R2 4:15
      { time: 263, rank: 155, top: 26.3 },   // R3 4:23
      { time: 258, rank: 133, top: 22.7 },   // R4 4:18
      { time: 264, rank: 137, top: 23.3 },   // R5 4:24
      { time: 259, rank: 145, top: 24.9 },   // R6 4:19
      { time: 254, rank: 117, top: 20.0 },   // R7 4:14
      { time: 250, rank:  63, top: 11.0 },   // R8 4:10 — fastest run, and best-ranked, last
    ],
    // Same source as the runs: the app's Metrics tab. These sum to exactly the
    // published 28:32 stations total, which the replay-derived times missed by 3s.
    stations: [
      { name: "Ski Erg 1000 m",         time: 258, rank: 176, top: 29.8 },  // 4:18 — weakest element of the race
      { name: "Sled Push 50 m",         time: 146, rank:  89, top: 15.1 },  // 2:26
      { name: "Sled Pull 50 m",         time: 231, rank: 110, top: 18.6 },  // 3:51
      { name: "Burpee Broad Jump 80 m", time: 231, rank:  83, top: 14.0 },  // 3:51
      { name: "Row 1000 m",             time: 260, rank:  67, top: 11.4 },  // 4:20
      { name: "Farmers Carry 200 m",    time:  90, rank:  12, top:  2.0 },  // 1:30 — top 2% of the field
      { name: "Sandbag Lunge 100 m",    time: 229, rank:  89, top: 15.2 },  // 3:49
      { name: "Wall Balls 100",         time: 267, rank:  65, top: 11.2 },  // 4:27
    ],
  },
  },
"24428021040": {
    date:"2026-09-20", name:"Hyrox circle ", type:null,
    totalTime:3786, avgHR:130, maxHR:178,
    description:``,
    photos:[],
    laps:[{i:1,t:656,avgHr:118,maxHr:132,dist:1774,role:"warmup"},{i:2,t:1346,avgHr:88,maxHr:122,dist:557,role:"run"},{i:3,t:235,avgHr:153,maxHr:166,dist:952,role:"run"},{i:4,t:109,avgHr:150,maxHr:165,dist:115,role:"station"},{i:5,t:197,avgHr:166,maxHr:171,dist:628,role:"run"},{i:6,t:191,avgHr:171,maxHr:174,dist:733,role:"run"},{i:7,t:139,avgHr:168,maxHr:174,dist:614,role:"run"},{i:8,t:101,avgHr:170,maxHr:174,dist:100,role:"station"},{i:9,t:150,avgHr:172,maxHr:174,dist:644,role:"run"},{i:10,t:269,avgHr:163,maxHr:174,dist:105,role:"station"},{i:11,t:391,avgHr:169,maxHr:178,dist:1810,role:"run"},{i:12,t:1,avgHr:178,maxHr:178,dist:7,role:"station"}],
  },
"24495571783": {
    date:"2026-09-25", name:"Hyrox circle", type:null,
    totalTime:2720, avgHR:123, maxHR:165,
    description:``,
    photos:[],
    laps:[{i:1,t:2701,avgHr:123,maxHr:165,dist:2010,role:"run"},{i:2,t:18,avgHr:140,maxHr:147,dist:3,role:"station"}],
  },
"25117015855": {
    date:"2026-11-18", name:"Hyrox circuit · 3 rounds · 47:00", type:null,
    totalTime:86, avgHR:151, maxHR:170,
    description:`3 rounds:
1km Treadmill run
40m Sled pull
20 Burpee broad jumps
500m SkiErg
40m Farmers carry
Total 47:00
Felt normal
RPE 8

#log v1 2026-11-18-1045-circuit`,
    photos:[],
    laps:[{i:1,t:86,avgHr:151,maxHr:170,role:"station"}],
  },
"25116952561": {
    date:"2026-11-18", name:"Hyrox circuit · 3 rounds · 47:00", type:null,
    totalTime:2848, avgHR:146, maxHR:170,
    description:`3 rounds:
1km Treadmill run
40m Sled pull
20 Burpee broad jumps
500m SkiErg
40m Farmers carry
Total 47:00
Felt normal
RPE 8

#log v1 2026-11-18-1045-circuit`,
    photos:[],
    laps:[{i:1,t:2848,avgHr:146,maxHr:170,role:"station"}],
  },
};

/* ── Official finish time for a raw Garmin activity row ───────────────────
   The watch is never stopped exactly on the finish line, so a race's recorded
   duration overstates it (Athens: 1:10:07 recorded, 1:09:23 official). Where a
   session carries official results those own the duration, and the activity
   rows in the log, the week board and the sim log show that instead of what
   the watch happened to capture. Keyed by date + title because update.py
   writes both from the same Garmin activity, so they always agree. */
// Keyed by DATE, not by name. The name is Garmin's and the athlete can change
// it at any time; keying on it meant a rename in Garmin Connect silently
// unhooked the official time and the race quietly went back to reading as the
// watch recording. There is at most one official race in a day, so the date
// identifies it — the title only has to still look like a Hyrox session.
const OFFICIAL_DURATIONS = (() => {
  const m = {};
  Object.values(HYROX_DATA).forEach(s => {
    if (s.official && s.official.finishTime) m[s.date] = s.official.finishTime;
  });
  return m;
})();
// Official finish for this activity row, or null when it has no official result.
const officialDur = (a) =>
  (a && /hyrox/i.test(a.Title || "") ? OFFICIAL_DURATIONS[a._date] ?? null : null);
// What to print as this activity's duration: official when there is one.
const shownDur = (a) => officialDur(a) ?? (a ? a._dur : 0);

// ── Canonical Hyrox station catalog (for plan generation + station matching) ──
// Use these exact names when assigning stationNames so trend matching works.
const HYROX_STATIONS = [
  "Ski Erg 1000 m",
  "Sled Push 50 m",
  "Sled Pull 50 m",
  "Burpee Broad Jump 80 m",
  "Rowing 1000 m",
  "Farmer Walk 200 m",
  "Lunges 100 m",
  "Wall Balls 100",
];


// Body fat — fetched live from Google Sheets
// CORS proxy needed — Google Sheets blocks direct browser fetch
const SHEET_ID = "1Kdiy4LbhG_C5c8XcT8nwrOJxiyufUCWwxRORqN84zyg";
const SHEET_URL = `https://corsproxy.io/?${encodeURIComponent(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`)}`;

const BF_FALLBACK = [
  {date:"2025-01-02",bf:14.7},{date:"2025-01-09",bf:14.3},{date:"2025-01-15",bf:13.9},
  {date:"2025-01-22",bf:13.9},{date:"2025-01-29",bf:13.4},{date:"2025-02-05",bf:13.0},
  {date:"2025-02-12",bf:13.4},{date:"2025-02-19",bf:14.3},{date:"2025-02-26",bf:13.4},
  {date:"2025-03-05",bf:13.4},{date:"2025-03-11",bf:12.5},{date:"2025-03-15",bf:12.5},
  {date:"2025-03-21",bf:11.5},{date:"2025-03-27",bf:13.4},{date:"2025-04-02",bf:13.0},
  {date:"2025-04-09",bf:13.4},{date:"2025-04-16",bf:13.0},{date:"2025-05-01",bf:13.4},
  {date:"2025-05-14",bf:13.9},{date:"2025-06-01",bf:13.9},{date:"2025-06-13",bf:13.4},
  {date:"2026-03-25",bf:7.6},
];

function parseSheetBf(csvText) {
  try {
    const rows = csvText.split("\n").map(r => r.split(",").map(c => c.trim().replace(/^"|"$/g,"")));
    // Row 1 (index 0) = dates, Row 5 (index 4) = body fat %
    const dateRow = rows[0] || [];
    const bfRow = rows[4] || [];
    const entries = [];
    for (let i = 1; i < dateRow.length; i++) {
      const d = dateRow[i];
      const v = parseFloat(bfRow[i]);
      // Only include valid dates and sensible BF values (9–20%), filtering outliers
      if (d && d.match(/^\d{4}-\d{2}-\d{2}$/) && v >= 9 && v <= 20) {
        entries.push({ date: d, bf: v });
      }
    }
    return entries.length > 0 ? entries.sort((a,b) => a.date.localeCompare(b.date)) : BF_FALLBACK;
  } catch {
    return BF_FALLBACK;
  }
}

const CSV_DATA = `Activity Type,Date,Favorite,Title,Distance,Calories,Time,Avg HR,Max HR,Aerobic TE,Avg Bike Cadence,Max Bike Cadence,Avg Speed,Max Speed,Total Ascent,Total Descent,Avg Stride Length,Avg Vertical Ratio,Avg Vertical Oscillation,Avg Ground Contact Time,Avg GCT Balance,Avg GAP,Normalized Power® (NP®),Training Stress Score®,Avg Power,Max Power,Steps,Total Reps,Total Sets,Body Battery Drain,Decompression,Best Lap Time,Number of Laps,Avg Resp,Min Resp,Max Resp,Avg Stress,Max Stress,Moving Time,Elapsed Time,Min Elevation,Max Elevation
"Strength Training","2026-12-02 17:46:53","false","Upper body — OHP 50 · Pull-ups · Bench press 80 · Barbell row 50 · Wall balls 6 · Crunch","0,00","387","01:04:33","96","168","1,8","--","--","--","--","33","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:59:08","01:04:33","--","--"
"Indoor Rowing","2026-12-02 17:34:41","false","Row 2602m 10:00 · 1:55/500m","2,60","151","00:10:10","150","163","2,4","--","--","3:54","--","48","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:10","00:10:10","--","--"
"Tennis V2","2026-12-02 11:52:48","false","Sparring 🎾 Šarūnas 1:6 2:6","0,71","626","01:08:41","123","169","2,7","27","--","96:20","--","110","strap","--","--","--","38,51","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:41","01:08:41","--","--"
"Indoor Cardio","2026-12-01 21:04:32","false","SkiErg 4×1000m · 2:02/500m","4,00","230","00:21:23","125","167","2,5","--","--","5:20","--","68","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","8","--","--","--","--","--","00:21:23","00:21:23","--","--"
"Tennis V2","2026-12-01 10:16:32","false","Training🎾","0,26","663","01:38:19","104","161","2,1","10","--","387:35","--","93","wrist","--","--","--","25,20","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:57","01:38:19","--","--"
"Running","2026-11-29 18:08:00","false","Z2 60min","11,00","774","01:00:55","133","144","3,1","174","--","5:32","--","94","strap","80","55","--","103,96","7,4","7,9","268","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:00:55","01:00:55","--","--"
"Tennis V2","2026-11-29 11:52:12","false","Mix doubles - sparring🎾Ina/Artūras","0,43","327","01:09:10","90","143","0,4","22","--","160:15","--","9","strap","--","--","--","27,72","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:27","01:09:10","--","--"
"Strength Training","2026-11-28 16:30:33","false","Upper body — OHP 45 · Pull-ups · Bench press 80 · Barbell row 50 · Wall balls 6","0,00","337","01:04:18","87","165","1,8","--","--","--","--","30","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:04:18","01:04:18","--","--"
"Indoor Rowing","2026-11-28 16:17:02","false","Row 2500m 10:00 · 2:00/500m","2,50","130","00:10:44","128","156","2,1","--","--","4:17","--","33","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:44","00:10:44","--","--"
"Treadmill Running","2026-11-27 12:44:22","false","3x2km @ threshold (90s rest)","8,37","583","00:44:25","148","176","3,9","166","--","5:18","--","204","strap","--","--","--","111,27","7,1","7,8","284","--","--","--","--","--","--","--","--","--","No","--","7","--","--","--","--","--","00:43:43","00:44:25","--","--"
"Hiit","2026-11-25 19:59:19","false","Run+ski · 4 rounds","0,00","540","00:47:40","149","170","3,6","--","--","--","--","230","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:31:12","00:47:40","--","--"
"Strength Training","2026-11-24 20:27:35","false","Upper body — OHP 55 · Sled pull 120 · Wall balls 6","0,00","414","00:41:13","122","167","2,5","--","--","--","--","89","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:40:26","00:41:13","--","--"
"Indoor Cardio","2026-11-24 20:08:07","false","SkiErg 3×1000m · 2:04/500m","3,00","176","00:16:01","126","165","2,3","--","--","5:20","--","54","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","6","--","--","--","--","--","00:16:01","00:16:01","--","--"
"Tennis V2","2026-11-24 10:09:44","false","Tennis","0,27","494","01:45:46","91","138","0,4","13","--","387:35","--","16","strap","--","--","--","20,03","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:38","01:45:46","--","--"
"Walking","2026-11-23 19:54:45","false","Walking","0,65","72","00:33:51","64","73","0,0","57","--","51:55","--","1","wrist","--","--","--","33,52","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:54","00:33:51","--","--"
"Cycling","2026-11-22 17:22:21","false","Indoor bike 33.1km 1:10:00 · 28.4km/h","33,10","641","01:10:01","119","138","2,1","--","--","2:06","--","32","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:10:01","01:10:01","--","--"
"Tennis V2","2026-11-22 15:08:53","false","Andrius Ladauskas🎾3:6 3:3","0,45","592","01:22:28","107","156","2,0","17","--","185:11","--","60","strap","--","--","--","32,44","--","--","--","--","--","--","--","--","--","--","--","--","No","--","3","--","--","--","--","--","00:06:07","01:22:28","--","--"
"Running","2026-11-21 09:38:01","false","3x2km @ threshold (60s rest) / wind SW","8,02","565","00:37:56","152","172","3,8","174","--","4:43","--","179","strap","56","39","--","120,89","6,5","8,0","250","--","--","--","--","--","--","--","--","--","No","--","9","--","--","--","--","--","00:37:54","00:37:56","--","--"
"Walking","2026-11-20 22:16:39","false","Walking","0,00","104","01:28:04","49","67","0,0","1","--","--","--","0","wrist","--","--","--","2,25","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:00:05","01:28:04","--","--"
"Cycling","2026-11-20 11:04:03","false","Vilnius Cycling","4,95","100","00:15:44","96","121","0,3","--","--","3:10","--","5","strap","23","86","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:33","00:16:12","--","--"
"Tennis V2","2026-11-20 09:04:13","false","Vilius Sodeika🎾sparring 6:2 4:1","0,68","538","01:26:11","103","181","2,7","22","--","127:13","--","175","strap","--","--","--","36,02","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:43","01:26:11","--","--"
"Cycling","2026-11-20 08:31:49","false","Vilnius Cycling","5,04","156","00:21:17","101","136","0,8","--","--","4:13","--","14","wrist","116","51","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:19:32","00:22:25","--","--"
"Other","2026-11-19 13:17:01","false","Sauna","0,00","38","00:16:32","66","83","0,0","0","--","--","--","1","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:32","00:16:32","--","--"
"Strength Training","2026-11-19 12:13:28","false","Lower body — Squat 80 · RDL 90 · Lunges 40 · Calf 30 · Wall drive","0,00","221","00:54:51","81","147","0,7","--","--","--","--","12","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:54:51","00:54:51","--","--"
"Hiit","2026-11-18 10:27:06","false","Circuit · 1 rounds · 1:25","0,00","20","00:01:26","151","170","0,8","--","--","--","--","23","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:01:26","00:01:26","--","--"
"Hiit","2026-11-18 09:32:09","false","Hyrox circuit · 3 rounds · 47:00","0,00","614","00:47:27","146","170","3,6","--","--","--","--","169","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:00","00:47:27","--","--"
"Cycling","2026-11-17 20:41:08","false","Vilnius Cycling","1,78","43","00:07:17","89","110","0,1","--","--","4:05","--","2","wrist","15","28","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:19","00:07:17","--","--"
"Strength Training","2026-11-17 19:49:20","false","Strength","0,00","102","00:21:08","85","120","0,3","--","--","--","--","4","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:21:08","00:21:32","--","--"
"Indoor Cardio","2026-11-17 19:36:35","false","SkiErg 2304m 10:00 · 2:10/500m","2,30","135","00:10:10","134","152","2,1","--","--","4:25","--","31","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:10","00:10:10","--","--"
"Strength Training","2026-11-17 19:06:10","false","Upper body — Pull-ups · OHP 60 · Bench press 80 · Barbell row 45 · Crunch","0,00","113","00:30:10","75","125","0,1","--","--","--","--","2","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:30:10","00:30:10","--","--"
"Cycling","2026-11-17 18:47:44","false","Vilnius Cycling","1,86","59","00:09:17","92","112","0,2","--","--","4:59","--","3","wrist","51","2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:48","00:09:17","--","--"
"Tennis V2","2026-11-17 10:08:23","false","Tennis","0,43","611","01:56:56","97","136","1,1","14","--","273:13","--","15","strap","--","--","--","26,39","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:07:15","01:56:56","--","--"
"Running","2026-11-16 18:19:38","false","Easy run Z2","8,59","508","00:50:53","130","157","2,2","172","--","5:55","--","66","strap","65","64","--","98,11","7,8","7,8","273","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:50:51","00:50:53","--","--"
"Other","2026-11-15 18:30:33","false","Sauna","0,00","175","01:18:16","63","154","0,4","1","--","--","--","40","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:18:16","02:25:21","--","--"
"Cycling","2026-11-15 11:33:23","false","Indoor Cycling","0,00","177","00:15:00","122","135","1,6","--","--","--","--","20","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:00","00:15:00","--","--"
"Indoor Running","2026-11-15 10:43:32","false","Indoor Running","4,97","533","00:36:07","154","178","3,7","133","--","7:15","--","243","wrist","--","--","--","107,61","7,8","8,2","249","--","--","--","--","--","--","--","--","--","No","--","14","--","--","--","--","--","00:27:18","00:36:07","--","--"
"Indoor Running","2026-11-15 10:03:09","false","Indoor Running","1,56","178","00:26:07","100","134","1,2","69","--","16:46","--","15","wrist","--","--","--","96,75","8,9","8,3","284","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:49","00:33:54","--","--"
"Other","2026-11-14 12:45:45","false","Sauna","0,00","95","00:20:09","86","192","0,7","0","--","--","--","71","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:09","00:24:54","--","--"
"Tennis V2","2026-11-14 11:35:36","false","Sparring 🎾 Artūras Jakas","0,30","267","00:56:24","94","138","0,6","19","--","185:11","--","9","strap","--","--","--","28,80","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:55","00:56:24","--","--"
"Strength Training","2026-11-13 08:37:43","false","Upper body — Pull-ups · OHP 60 · Sled pull 60","0,00","239","00:57:36","81","138","0,6","--","--","--","--","11","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:57:36","00:57:36","--","--"
"Indoor Cardio","2026-11-13 08:23:03","false","SkiErg 4×560m · 2:14/500m","2,24","116","00:10:44","120","146","1,5","--","--","4:47","--","27","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","6","--","--","--","--","--","00:10:44","00:11:26","--","--"
"Running","2026-11-11 17:49:52","false","Z1 70min","11,07","842","01:11:03","116","155","3,1","161","--","6:25","--","92","strap","83","81","--","98,44","8,3","8,2","284","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:09:06","01:22:33","--","--"
"Hiit","2026-11-09 18:57:41","false","Circuit · 2 rounds · 30:00","0,00","469","00:42:35","149","173","3,6","--","--","--","--","180","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:23:21","00:49:43","--","--"
"Tennis V2","2026-11-09 11:00:00","false","Tennis training ","0,00","644","02:00:00","120","149","--","--","--","--","--","--","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","02:00:00","02:00:00","--","--"
"Treadmill Running","2026-11-08 10:54:42","false","Z2 10km curved treadmill","10,00","791","01:12:53","128","145","2,7","167","--","7:17","--","62","strap","--","--","--","67,01","10,7","7,2","302","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:12:51","01:12:53","--","--"
"Walking","2026-11-07 19:37:14","false","Walking","4,53","271","01:02:16","68","81","0,4","103","--","13:45","--","6","wrist","--","--","--","70,89","--","--","--","--","--","--","--","--","--","--","--","--","No","--","5","--","--","--","--","--","00:58:11","01:02:16","--","--"
"Strength Training","2026-11-06 18:36:27","false","Lower body — Squat 80 · RDL 80 · Lunges 35 · Sled push · Calf 30 · Crunch","0,00","274","00:44:20","96","222","1,5","--","--","--","--","37","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:43:39","00:44:20","--","--"
"Treadmill Running","2026-11-06 10:08:04","false","Treshold 3x2km 14kmh 14kmh 13.5kmh","6,85","469","00:34:16","147","171","3,5","168","--","5:00","--","167","strap","--","--","--","100,44","7,8","8,0","269","--","--","--","--","--","--","--","--","--","No","--","7","--","--","--","--","--","00:33:02","00:34:16","--","--"
"Tennis V2","2026-11-04 14:31:23","false","Tennis","0,81","800","01:26:39","127","167","2,9","26","--","106:50","--","147","strap","--","--","--","36,37","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:34","01:26:39","--","--"
"Cycling","2026-11-03 18:47:48","false","Vilnius Cycling","1,11","16","00:03:52","98","190","0,0","--","--","3:29","--","1","strap","2","28","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:44","00:03:52","--","--"
"Strength Training","2026-11-03 17:17:48","false","Upper body workout","0,00","286","00:48:57","95","148","0,7","--","--","--","--","17","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:48:57","00:48:57","--","--"
"Indoor Cardio","2026-11-03 17:05:40","false","Ski-ERG","2,33","134","00:10:04","136","152","2,1","--","--","4:19","--","35","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:04","00:10:04","--","--"
"Cycling","2026-11-03 16:44:00","false","Vilnius Cycling","1,76","68","00:09:03","99","121","0,3","--","--","5:08","--","5","wrist","38","4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:18","00:10:04","--","--"
"Cycling","2026-11-02 19:52:29","false","Vilnius Cycling","4,98","105","00:14:34","97","122","0,5","--","--","2:55","--","7","wrist","23","89","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:21","00:15:35","--","--"
"Tennis V2","2026-11-02 18:00:47","false","Ina Lukošienė🎾sparring","0,54","687","01:30:12","112","163","2,3","20","--","166:39","--","68","strap","--","--","--","30,00","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:48","01:30:12","--","--"
"Cycling","2026-11-02 17:37:21","false","Vilnius Cycling","5,10","193","00:17:49","122","145","1,5","--","--","3:29","--","20","strap","95","18","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:44","00:18:18","--","--"
"Cycling","2026-11-01 21:07:03","false","Vilnius Cycling","1,84","46","00:06:41","96","110","0,2","--","--","3:38","--","3","wrist","4","36","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:40","00:06:41","--","--"
"Strength Training","2026-11-01 19:59:36","false","Lower body workout","0,00","300","00:46:06","99","156","1,3","--","--","--","--","59","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:23:07","00:46:06","--","--"
"Indoor Rowing","2026-11-01 19:46:47","false","Indoor Rowing","2,48","143","00:10:07","145","162","2,3","--","--","4:05","--","43","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:07","00:10:07","--","--"
"Cycling","2026-11-01 19:30:35","false","Vilnius Cycling","1,86","83","00:08:16","112","128","0,6","--","--","4:26","--","8","wrist","52","11","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:13","00:08:16","--","--"
"Cycling","2026-11-01 15:01:04","false","Vilnius Cycling","5,00","129","00:17:42","100","125","2,2","--","--","3:32","--","42","strap","23","86","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:00","00:18:28","--","--"
"Tennis V2","2026-11-01 12:59:35","false","Vainius Sodeika🎾sparring","0,57","533","01:31:37","98","139","1,2","18","--","160:15","--","18","strap","--","--","--","34,67","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:07:35","01:31:37","--","--"
"Cycling","2026-11-01 12:31:16","false","Vilnius Cycling","5,08","166","00:19:16","111","141","1,0","--","--","3:47","--","13","strap","90","12","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:19:05","00:19:26","--","--"
"Tennis V2","2026-10-31 14:33:20","false","Rokas Mačiulaitis🎾sparring 6:6 7:10 10:8","0,58","687","01:27:19","113","156","2,3","19","--","150:09","--","63","strap","--","--","--","35,03","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:07:33","01:27:19","--","--"
"Cycling","2026-10-30 17:27:40","false","Vilnius Cycling","5,88","207","00:23:22","109","131","1,0","--","--","3:58","--","14","wrist","84","48","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:39","04:59:19","--","--"
"Running","2026-10-30 13:41:23","false","Z2 10km","10,14","729","00:54:38","140","149","3,3","176","--","5:23","--","108","strap","49","45","--","105,71","7,1","7,7","260","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:54:37","00:54:38","--","--"
"Cycling","2026-10-29 18:27:03","false","Vilnius Cycling","5,95","182","00:21:19","106","123","0,6","--","--","3:35","--","8","wrist","90","53","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:19:55","04:42:30","--","--"
"Indoor Running","2026-10-29 11:01:08","false","Circle: {1km run, 40m sled pull, 10BBJ, 500m row, 50 FC}x2 + 1km run","3,64","549","00:43:10","142","172","3,7","94","--","11:51","--","175","strap","--","--","--","86,18","6,7","6,4","344","--","--","--","--","--","--","--","--","--","No","--","14","--","--","--","--","--","00:27:09","00:43:10","--","--"
"Cycling","2026-10-28 13:47:11","false","Vilnius Cycling","5,13","141","00:14:52","110","123","0,8","--","--","2:53","--","11","wrist","40","25","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:44","00:14:59","--","--"
"Cycling","2026-10-28 12:15:43","false","Vilnius Cycling","4,77","141","00:14:51","112","125","0,9","--","--","3:06","--","12","wrist","31","25","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:48","00:14:51","--","--"
"Tennis V2","2026-10-28 09:05:31","false","🎾 Laurynas Sederevičius 7:5 4:6 10:6","1,25","1069","01:45:05","131","168","3,2","28","--","83:45","--","208","strap","--","--","--","42,55","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:37","01:45:05","--","--"
"Cycling","2026-10-27 19:59:10","false","Vilnius Cycling","1,83","49","00:07:08","95","113","0,2","--","--","3:54","--","3","wrist","5","36","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:08","00:07:47","--","--"
"Strength Training","2026-10-27 18:59:54","false","Upper body workout","0,00","206","00:39:32","94","133","0,5","--","--","--","--","9","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:39:32","00:39:32","--","--"
"Cycling","2026-10-27 18:43:14","false","Vilnius Cycling","1,80","80","00:09:41","103","126","0,5","--","--","5:23","--","6","wrist","40","3","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:14","00:09:44","--","--"
"Tennis V2","2026-10-27 10:07:38","false","Tennis training ","0,57","971","02:43:25","103","166","2,2","15","--","287:21","--","59","strap","--","--","--","23,93","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:32","02:43:25","--","--"
"Tennis V2","2026-10-26 11:10:01","false","Tennis","0,35","542","01:29:00","101","155","1,8","16","--","252:31","--","37","strap","--","--","--","25,06","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:47","01:29:00","--","--"
"Strength Training","2026-10-25 19:36:30","false","Lower body workout","0,00","353","00:46:34","109","157","2,0","--","--","--","--","44","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:22","00:46:34","--","--"
"Indoor Rowing","2026-10-25 19:31:40","false","Indoor row 1km","1,00","53","00:03:59","140","158","1,2","--","--","3:59","--","15","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:59","00:03:59","--","--"
"Cycling","2026-10-25 13:29:25","false","Vilnius Cycling","4,85","131","00:14:32","109","141","0,7","--","--","2:59","--","9","strap","52","114","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:13","00:14:38","--","--"
"Tennis V2","2026-10-25 12:43:42","false","Tennis","1,26","343","00:45:24","107","154","2,1","46","--","35:59","--","39","strap","--","--","--","60,39","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:18:00","00:45:24","--","--"
"Cycling","2026-10-25 11:32:18","false","Vilnius Cycling","4,96","213","00:15:48","133","153","2,2","--","--","3:11","--","41","wrist","83","20","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:46","00:15:48","--","--"
"Cycling","2026-10-24 14:59:09","false","Vilnius Cycling","4,92","142","00:17:01","105","141","0,9","--","--","3:27","--","12","strap","50","110","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:47","00:17:53","--","--"
"Tennis V2","2026-10-24 13:02:02","false","Rokas Mačiulaitis🎾 0:6 5:7","0,82","840","01:28:50","128","167","2,9","24","--","108:55","--","122","strap","--","--","--","37,85","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:07","01:28:50","--","--"
"Cycling","2026-10-24 12:40:00","false","Vilnius Cycling","5,07","215","00:17:51","129","157","2,1","--","--","3:31","--","33","strap","117","37","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:25","00:18:19","--","--"
"Cycling","2026-10-23 18:12:47","false","Vilnius Cycling","1,85","53","00:07:10","98","124","0,3","--","--","3:53","--","4","wrist","2","35","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:50","00:07:33","--","--"
"Strength Training","2026-10-23 17:01:14","false","Strength - upper body","0,00","170","00:41:08","88","132","0,4","--","--","--","--","5","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:11","00:41:08","--","--"
"Cycling","2026-10-23 16:43:20","false","Vilnius Cycling","1,72","58","00:08:11","96","118","0,3","--","--","4:45","--","4","wrist","42","8","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:06","00:09:33","--","--"
"Running","2026-10-22 21:22:44","false","Z2 50min 1st after flu ","8,71","618","00:48:55","131","143","2,9","175","--","5:37","--","72","strap","54","40","--","101,98","7,2","7,5","270","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:48:55","00:49:27","--","--"
"Tennis V2","2026-10-21 20:30:48","false","Tennis","3,94","643","01:09:33","125","160","2,6","86","--","17:40","--","99","strap","--","--","--","65,58","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:53:40","01:09:33","--","--"
"Tennis V2","2026-10-20 10:05:13","false","Tennis","0,28","680","01:19:24","116","167","2,5","12","--","282:29","--","106","wrist","--","--","--","29,44","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:12","01:19:24","--","--"
"Tennis V2","2026-10-14 13:17:14","false","Tennis","0,52","676","01:14:06","123","171","2,6","24","--","142:27","--","127","wrist","--","--","--","29,09","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:07:44","01:14:06","--","--"
"Tennis V2","2026-10-13 10:08:37","false","Tennis","0,18","689","01:24:31","115","157","2,5","10","--","462:57","--","94","wrist","--","--","--","21,64","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:01","01:24:31","--","--"
"Other","2026-10-11 09:37:26","false","Sauna","0,00","57","00:11:21","86","121","0,2","0","--","--","--","3","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:11:21","00:11:22","--","--"
"Tennis V2","2026-10-11 08:01:56","false","Tennis","0,91","763","01:29:17","119","154","2,6","27","--","98:02","--","106","wrist","--","--","--","37,36","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:11:34","01:29:17","--","--"
"Other","2026-10-10 13:07:33","false","Sauna","0,00","66","00:16:13","81","218","0,1","0","--","--","--","2","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:13","00:16:13","--","--"
"Treadmill Running","2026-10-10 11:46:32","false","Z2 70min","12,80","802","01:10:05","131","146","2,8","180","--","5:28","--","66","strap","--","--","--","115,96","6,2","7,4","260","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:09:55","01:10:39","--","--"
"Tennis V2","2026-10-09 13:30:17","false","Tennis","0,69","819","01:33:39","120","164","2,7","24","--","135:30","--","119","strap","--","--","--","30,95","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:58","01:33:39","--","--"
"Inline Skating","2026-10-08 16:12:26","false","Vilnius Inline Skating 10km","9,77","298","00:41:59","105","121","1,1","--","--","4:17","--","14","strap","43","41","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:41:36","00:41:59","--","--"
"Cycling","2026-10-08 15:44:14","false","Vilnius Cycling","2,22","45","00:06:41","95","113","0,1","--","--","3:01","--","2","strap","17","41","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:56","00:06:41","--","--"
"Strength Training","2026-10-08 14:51:28","false","Strength - upper","0,00","360","00:46:31","105","163","2,4","--","--","--","--","54","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:27:15","00:46:31","--","--"
"Indoor Cardio","2026-10-08 14:38:33","false","Ski-ERG 10min 2380m","0,00","141","00:10:18","137","155","2,2","--","--","--","--","35","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:18","00:10:18","--","--"
"Cycling","2026-10-08 14:22:24","false","Vilnius Cycling","1,95","78","00:09:00","109","128","0,4","--","--","4:38","--","6","strap","58","3","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:53","00:09:00","--","--"
"Strength Training","2026-10-07 19:19:04","false","Strength: DL 100x6x3, kb swings, one leg steps, calves, Norwegian raise","0,00","330","00:48:35","103","147","1,4","--","--","--","--","22","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:48:35","00:48:35","--","--"
"Indoor Cardio","2026-10-07 19:07:43","false","Row 10min 2400m","0,00","136","00:09:59","138","152","2,1","--","--","--","--","34","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:59","00:09:59","--","--"
"Cycling","2026-10-07 18:49:52","false","Vilnius Cycling","1,95","90","00:11:29","103","127","0,5","--","--","5:53","--","7","strap","63","6","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:19","00:14:01","--","--"
"Tennis V2","2026-10-07 12:02:01","false","Andrius Verkelis🎾7/6(2) 7/6(0)","1,25","954","02:25:07","106","155","2,1","25","--","116:33","--","73","strap","--","--","--","34,57","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:59","02:25:07","--","--"
"Running","2026-10-06 18:52:16","false","Z2 10km","10,01","706","00:52:09","138","146","3,2","178","--","5:12","--","104","strap","62","51","--","107,56","7,0","7,7","258","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:52:09","00:52:09","--","--"
"Tennis V2","2026-10-06 10:12:39","false","Tennis training ","0,37","959","02:20:15","107","157","2,2","11","--","378:47","--","67","strap","--","--","--","23,60","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:31","02:20:15","--","--"
"Strength Training","2026-10-05 18:52:59","false","Strength: shoulders, pecs, biceps","0,00","142","01:01:39","85","123","0,2","--","--","--","--","3","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:01:39","01:01:39","--","--"
"Cycling","2026-10-05 15:32:12","false","Vilnius Cycling","2,22","48","00:07:26","131","190","0,2","--","--","3:20","--","3","strap","1","47","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:03","00:09:06","--","--"
"Cycling","2026-10-05 14:33:19","false","Z1 recovery 15min cycling","0,00","153","00:15:00","115","124","1,1","--","--","--","--","14","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:00","00:15:00","--","--"
"Multi Sport","2026-10-05 14:02:50","false","Compromised 3x[ski 1km+run 1km] 4:02/4:08 4:19/4:00 4:24/4:00","3,26","435","00:27:01","159","175","3,8","--","--","8:17","--","193","wrist","0","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","3","--","--","--","--","--","00:27:01","00:27:10","--","--"
"Cycling","2026-10-05 13:37:01","false","Vilnius Cycling","1,95","72","00:09:19","103","124","0,3","--","--","4:47","--","4","strap","58","12","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:08","00:09:37","--","--"
"Cycling","2026-10-05 10:07:19","false","Vilnius Cycling","8,99","224","00:30:04","101","140","1,2","--","--","3:20","--","22","wrist","120","101","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:28:16","01:39:15","--","--"
"Other","2026-10-04 11:57:59","false","Mushrooming","2,28","215","01:16:37","71","120","0,2","23","--","33:36","--","3","wrist","57","61","--","131,72","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:40:36","01:36:04","--","--"
"Running","2026-10-04 08:37:16","false","Z2 Active Recovery ","9,71","679","00:57:03","123","135","2,8","174","--","5:52","--","65","strap","52","45","--","98,46","7,4","7,4","271","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:56:30","00:58:00","--","--"
"Running","2026-10-01 13:05:35","false","8x1km tempo 4:01","10,87","787","00:52:12","151","176","4,4","170","--","4:48","--","305","strap","52","49","--","121,00","6,2","7,6","264","--","--","--","--","--","--","--","--","--","No","--","17","--","--","--","--","--","00:51:43","00:52:32","--","--"
"Cycling","2026-09-30 20:00:13","false","Vilnius Cycling","1,80","83","00:05:39","131","141","1,8","--","--","3:08","--","25","strap","3","46","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:31","00:05:47","--","--"
"Strength Training","2026-09-30 18:57:06","false","Strength - lats and core","0,00","156","00:25:46","95","128","0,4","--","--","--","--","5","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:25:46","00:25:46","--","--"
"Indoor Cardio","2026-09-30 18:33:58","false","SkiErg TT 10min warmup-2290m, 1000m- 3:57 (post tennis)","0,00","226","00:17:18","136","170","2,5","--","--","--","--","60","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","4","--","--","--","--","--","00:17:18","00:17:18","--","--"
"Cycling","2026-09-30 18:15:01","false","Vilnius Cycling","1,62","75","00:08:01","110","130","0,5","--","--","4:57","--","7","strap","45","4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:07:59","00:08:01","--","--"
"Tennis V2","2026-09-30 13:56:22","false","Andrius Jonaitis🎾6/3 6/3","0,95","812","01:33:34","119","169","2,7","28","--","98:37","--","110","strap","--","--","--","36,90","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:36","01:34:00","--","--"
"Tennis V2","2026-09-29 10:05:54","false","Tennis training ","0,58","669","01:42:12","102","150","2,0","17","--","175:26","--","43","strap","--","--","--","34,47","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:25","01:42:12","--","--"
"Other","2026-09-26 14:59:39","false","Sauna","0,00","65","00:20:01","73","163","0,2","1","--","--","--","11","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:01","00:20:01","--","--"
"Cycling","2026-09-26 13:49:02","false","Indoor Cycling Active Recovery 1h","24,00","460","01:00:32","108","127","1,6","--","--","2:31","--","19","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:00:32","01:00:32","--","--"
"Indoor Running","2026-09-25 18:32:09","false","Hyrox circle","2,01","473","00:45:19","123","165","2,8","64","--","22:31","--","100","strap","--","--","--","72,78","15,4","10,6","460","--","--","--","--","--","--","--","--","--","No","--","2","--","--","--","--","--","00:26:28","00:48:17","--","--"
"Treadmill Running","2026-09-25 10:09:41","false","Tempo 3x2km 14kmh 14.5km 14.5kmh 60s rest","8,00","496","00:39:18","141","169","3,4","175","--","4:54","--","130","strap","--","--","--","100,51","7,3","7,6","270","--","--","--","--","--","--","--","--","--","No","--","7","--","--","--","--","--","00:38:40","00:39:18","--","--"
"Tennis V2","2026-09-24 10:06:49","false","Training🎾1:1","0,30","420","01:20:02","90","143","1,2","13","--","273:13","--","17","strap","--","--","--","28,16","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:38","01:20:02","--","--"
"Treadmill Running","2026-09-22 19:58:09","false","Z2 60m","10,53","703","01:00:33","133","143","2,9","178","--","5:45","--","72","strap","--","--","--","110,96","6,5","7,4","265","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:59:58","01:00:35","--","--"
"Other","2026-09-22 11:50:40","false","Sauna 15m","0,00","57","00:15:08","77","101","0,1","0","--","--","--","2","strap","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:08","00:15:08","--","--"
"Tennis V2","2026-09-22 10:01:16","false","Vainius Sodeika🎾sparring","0,83","514","01:35:07","96","146","0,9","23","--","114:09","--","16","strap","--","--","--","38,44","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:49","01:35:07","--","--"
"Strength Training","2026-09-21 18:49:52","false","Strength","0,00","369","00:47:50","111","195","2,4","--","--","--","--","124","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:47:50","00:47:50","--","--"
"Tennis V2","2026-09-21 14:34:11","false","Povilas Lengvinas🎾5:7 1:6","0,91","624","01:27:06","109","148","2,0","28","--","96:20","--","44","strap","--","--","--","37,78","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:14","01:27:06","--","--"
"Indoor Running","2026-09-20 10:02:47","false","Hyrox circle ","8,04","698","01:03:05","130","178","4,2","112","--","7:50","--","239","strap","--","--","--","108,70","7,9","8,1","311","--","--","--","--","--","--","--","--","--","No","--","12","--","--","--","--","--","00:45:12","01:11:46","--","--"
"Cycling","2026-09-18 12:37:23","false","Vilnius Cycling","6,90","150","00:25:40","91","119","0,4","--","--","3:43","--","5","wrist","77","68","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:25:14","05:11:35","--","--"
"Other","2026-09-18 09:37:50","false","Sauna","0,00","41","00:10:00","80","96","0,1","0","--","--","--","2","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:00","00:10:00","--","--"
"Tennis V2","2026-09-18 08:00:47","false","Tennis","0,77","685","01:26:37","114","159","2,4","26","--","113:22","--","79","strap","--","--","--","34,05","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:47","01:26:37","--","--"
"Running","2026-09-17 20:54:18","false","Vilnius Running","7,10","457","00:40:15","130","139","2,4","173","--","5:40","--","59","strap","39","32","--","101,74","7,3","7,6","274","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:40:15","00:40:15","--","--"
"Cycling","2026-09-17 08:39:18","false","Vilnius Cycling","5,67","159","00:25:48","93","124","0,5","--","--","4:32","--","7","wrist","88","50","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:23:47","08:45:26","--","--"
"Other","2026-09-16 18:09:05","false","Sauna","0,00","73","00:20:30","75","135","0,3","0","--","--","--","4","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:30","00:20:30","--","--"
"Indoor Running","2026-09-16 16:33:58","false"," Compromised running + circle 30min","4,27","641","00:55:01","137","173","3,7","83","--","12:53","--","170","strap","--","--","--","87,94","12,7","10,8","395","--","--","--","--","--","--","--","--","--","No","--","10","--","--","--","--","--","00:31:44","01:13:42","--","--"
"Running","2026-09-15 18:48:53","false","Z2 1h","12,11","845","01:06:28","132","143","3,2","176","--","5:29","--","91","strap","61","55","--","103,65","7,1","7,6","270","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:06:27","01:06:31","--","--"
"Cycling","2026-09-15 09:37:47","false","Vilnius Cycling","4,67","115","00:19:40","91","119","0,4","--","--","4:12","--","5","wrist","60","34","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:20","07:14:35","--","--"
"Cycling","2026-09-14 21:01:28","false","Vilnius Cycling","4,99","102","00:17:10","91","112","0,4","--","--","3:26","--","5","wrist","27","94","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:59","00:17:23","--","--"
"Tennis V2","2026-09-14 19:01:59","false","Tennis","0,68","809","01:29:13","121","166","2,6","29","--","131:14","--","104","strap","--","--","--","26,66","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:11:15","01:29:13","--","--"
"Cycling","2026-09-14 18:27:16","false","Vilnius Cycling","5,03","161","00:18:51","110","139","1,1","--","--","3:44","--","13","strap","93","29","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:18:48","00:18:51","--","--"
"Tennis V2","2026-09-13 13:55:45","false","Tennis","0,07","257","00:31:07","107","154","2,0","11","--","462:57","--","39","wrist","--","--","--","19,12","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:01:19","00:31:07","--","--"
"Tennis V2","2026-09-11 10:40:45","false","Tennis training ","0,22","413","01:20:16","91","136","0,7","14","--","370:22","--","10","strap","--","--","--","18,85","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:51","01:20:16","--","--"
"Running","2026-09-10 15:53:37","false","Z2 60min","10,83","762","00:57:42","132","144","3,1","178","--","5:19","--","90","strap","79","72","--","105,20","8,0","8,4","249","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:57:42","00:57:42","--","--"
"Running","2026-09-09 19:55:06","false","Corfu Z1 run","3,72","268","00:24:03","115","124","1,8","167","--","6:28","--","23","wrist","12","14","--","92,60","9,2","8,5","277","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:03","00:24:03","--","--"
"Strength Training","2026-09-09 10:22:55","false","Strength","0,00","134","00:57:27","66","123","0,1","--","--","--","--","2","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:57:27","00:57:27","--","--"
"Lap Swimming","2026-09-09 09:57:58","false","Pool Swim","0,32","78","00:08:02","107","126","0,6","--","--","19:51","--","10","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","2","--","--","--","--","--","00:06:24","00:24:20","--","--"
"Lap Swimming","2026-09-07 09:59:49","false","Pool Swim","0,44","123","00:23:15","82","136","0,4","--","--","20:06","--","7","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","2","--","--","--","--","--","00:08:47","00:26:34","--","--"
"Strength Training","2026-09-07 08:37:28","false","Strength","0,00","240","00:58:14","81","120","0,3","--","--","--","--","4","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:58:14","00:58:14","--","--"
"Indoor Running","2026-09-05 11:20:25","false","HYROX ATHENS - 1:09:23","8,99","985","01:09:23","151","177","4,4","123","--","7:43","--","300","wrist","--","--","--","110,50","7,6","8,2","245","--","--","--","--","--","--","--","--","--","No","--","16","--","--","--","--","--","00:48:35","01:09:23","--","--"
"Running","2026-09-04 07:45:51","false","5km Z1 + a few strides","5,17","381","00:29:48","122","150","2,5","172","--","5:45","--","51","wrist","14","17","--","101,16","8,5","8,6","262","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:29:47","00:29:56","--","--"
"Tennis V2","2026-09-02 10:11:57","false","Tennis","0,07","404","01:09:12","95","147","1,5","7","--","980:23","--","18","strap","--","--","--","14,12","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:01:33","01:09:12","--","--"
"Cycling","2026-09-01 12:47:34","false","Vilnius Cycling","3,33","108","00:16:54","93","123","0,5","--","--","5:05","--","7","wrist","55","20","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:55","09:48:19","--","--"
"Cycling","2026-08-31 07:39:23","false","Vilnius Cycling","6,91","145","00:27:18","88","116","0,4","--","--","3:57","--","5","wrist","65","61","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:26:18","09:59:48","--","--"
"Indoor Running","2026-08-31 19:00:31","false","Hyrox circle","2,55","529","00:42:19","137","173","3,3","77","--","16:35","--","163","strap","--","--","--","85,32","15,5","10,3","452","--","--","--","--","--","--","--","--","--","No","--","13","--","--","--","--","--","00:26:51","00:45:52","--","--"
"Tennis V2","2026-08-30 11:31:08","false","Tennis sparring with Arturas J","0,80","542","01:32:31","98","139","1,1","26","--","116:33","--","17","strap","--","--","--","33,24","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:20","01:32:31","--","--"
"Cycling","2026-08-29 16:40:59","false","Vilnius Cycling","5,19","62","00:17:46","78","127","0,1","--","--","3:25","--","2","strap","49","42","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:41","00:22:22","--","--"
"Indoor Running","2026-08-29 15:39:29","false","50 BBJ","0,03","74","00:05:01","147","159","1,7","19","--","148:48","--","23","strap","--","--","--","73,93","13,3","42,3","788","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:00:40","00:05:01","--","--"
"Indoor Running","2026-08-29 15:03:05","false","Hyrox: 4 runs + skierg, sled push, sled pull","4,24","497","00:30:20","162","174","3,9","135","--","7:09","--","203","strap","--","--","--","99,45","9,6","9,2","317","--","--","--","--","--","--","--","--","--","No","--","8","--","--","--","--","--","00:26:01","00:30:20","--","--"
"Cycling","2026-08-29 14:26:09","false","Vilnius Cycling","5,00","117","00:15:13","109","126","0,5","--","--","3:02","--","7","strap","53","48","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:10","00:15:13","--","--"
"Sky Diving","2026-08-27 11:33:00","false","Skydive Pociūnai 5 jumps","0,00","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","--","--","--","--"
"Sky Diving","2026-08-26 11:04:00","false","Skydive Pociūnai 5 jumps ","0,00","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","--","--","--","--"
"Running","2026-08-27 09:02:59","false","Vilnius - 16x400m Speed","10,40","772","00:56:09","144","174","3,7","157","--","5:24","--","276","strap","35","36","--","114,75","6,1","6,9","302","--","--","--","--","--","--","--","--","--","No","--","34","--","--","--","--","--","00:54:59","00:56:09","--","--"
"Sky Diving","2026-08-25 19:50:04","false","Skydive Kaunas 3 jumps","0,00","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","--","--","--","--"
"Indoor Running","2026-08-24 19:00:15","false","Hyrox circle","2,95","557","00:43:01","139","175","3,4","84","--","14:34","--","157","strap","--","--","--","79,41","16,1","13,6","409","--","--","--","--","--","--","--","--","--","No","--","7","--","--","--","--","--","00:29:15","00:46:07","--","--"
"Cycling","2026-08-24 07:41:52","false","Vilnius Cycling","7,25","167","00:26:03","95","123","0,5","--","--","3:35","--","7","wrist","62","55","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:25:37","09:39:26","--","--"
"Running","2026-08-23 14:56:09","false","Z2 10km","10,45","719","00:52:44","137","148","3,3","180","--","5:02","--","110","strap","57","56","--","110,16","6,3","7,2","261","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:52:44","00:53:16","--","--"
"Cycling","2026-08-23 13:21:48","false","Vilnius Cycling","5,97","131","00:19:12","90","126","0,5","--","--","3:13","--","7","strap","54","61","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:35","01:06:40","--","--"
"Cycling","2026-08-23 12:15:30","false","Vilnius Cycling","1,71","37","00:05:56","93","110","0,1","--","--","3:28","--","2","wrist","11","33","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:34","00:05:56","--","--"
"Strength Training","2026-08-23 11:13:49","false","Strength - DL, shoulders, back, dips","0,00","160","00:47:49","82","113","0,3","--","--","--","--","4","wrist","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:47:49","00:47:49","--","--"
"Cycling","2026-08-23 10:59:04","false","Vilnius Cycling","1,80","65","00:08:17","103","129","0,5","--","--","4:37","--","7","wrist","34","6","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:13","00:09:39","--","--"
"Running","2026-08-21 11:53:22","false","Z2 10km","10,02","685","00:51:29","135","145","3,1","179","--","5:08","--","--","--","50","53","--","109,00","6,7","7,5","266","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:51:28","00:52:04","--","--"
"Cycling","2026-08-20 08:46:24","false","Vilnius Cycling","6,80","153","00:25:14","93","120","0,3","--","--","3:42","--","--","--","76","64","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:55","09:12:07","--","--"
"Indoor Running","2026-08-19 19:17:50","false","Hyrox Full Simulation","8,44","1105","01:10:56","159","176","4,8","128","--","8:24","--","--","--","--","--","--","86,89","9,9","8,5","327","--","--","--","--","--","--","--","--","--","No","--","16","--","--","--","--","--","01:00:25","01:10:56","--","--"
"Cycling","2026-08-19 09:25:08","false","Vilnius Cycling","7,38","162","00:29:12","90","119","0,4","--","--","3:57","--","--","--","83","73","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:28:07","03:35:17","--","--"
"Tennis V2","2026-08-18 10:08:34","false","Tennis training ","0,22","491","01:43:25","89","133","0,5","12","--","462:57","--","--","--","--","--","--","18,77","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:22","01:43:25","--","--"
"Tennis V2","2026-08-17 19:15:41","false","sparring🎾Laurynas Pletkus","0,60","501","01:17:34","103","145","1,4","27","--","129:11","--","--","--","--","--","--","29,03","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:38","01:17:34","--","--"
"Cycling","2026-08-17 18:42:35","false","Vilnius Cycling","1,70","42","00:04:47","110","122","0,2","--","--","2:49","--","--","--","11","21","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:29","00:04:47","--","--"
"Running","2026-08-17 11:15:12","false","1h Z2","11,26","771","01:00:24","130","142","3,1","178","--","5:21","--","--","--","53","55","--","104,84","6,7","7,2","270","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:00:24","01:00:24","--","--"
"Cycling","2026-08-16 20:10:20","false","Vilnius Cycling","0,93","29","00:04:28","94","106","0,1","--","--","4:49","--","--","--","16","2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:17","00:05:33","--","--"
"Cycling","2026-08-16 13:23:33","false","Vilnius Cycling","30,58","439","01:51:12","81","110","0,2","--","--","3:38","--","--","--","220","216","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:46:55","04:14:06","--","--"
"Cycling","2026-08-16 11:45:30","false","Vilnius Cycling","1,80","44","00:06:41","93","115","0,1","--","--","3:43","--","--","--","1","38","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:43","00:07:05","--","--"
"Strength Training","2026-08-16 10:23:39","false","DL + Skierg 1km, 200 lunges, 100 burpees","0,00","411","00:55:26","104","159","2,2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:50:19","01:05:11","--","--"
"Cycling","2026-08-16 10:07:23","false","Vilnius Cycling","1,83","64","00:07:42","108","127","0,4","--","--","4:12","--","--","--","35","4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:07:35","00:07:48","--","--"
"Cycling","2026-08-14 12:12:15","false","Vilnius Cycling","5,10","136","00:16:10","126","138","0,8","--","--","3:10","--","--","--","48","45","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:50","00:16:14","--","--"
"Strength Training","2026-08-14 10:26:59","false","Back+shoulder strength ","0,00","503","01:05:56","112","169","2,5","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:05:56","01:05:56","--","--"
"Cycling","2026-08-14 09:55:36","false","Vilnius Cycling","5,26","100","00:15:32","98","115","0,3","--","--","2:57","--","--","--","35","31","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:58","00:15:32","--","--"
"Running","2026-08-13 13:43:54","false","8x {600m Tempo + 10 BBJ}","7,60","726","00:47:27","153","172","4,1","140","--","6:14","--","--","--","67","67","--","110,58","7,0","8,0","301","--","--","--","--","--","--","--","--","--","No","--","30","--","--","--","--","--","00:40:52","00:47:27","--","--"
"Cycling","2026-08-13 09:22:22","false","Vilnius Cycling","6,69","166","00:23:24","98","135","0,9","--","--","3:29","--","--","--","80","67","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:22:28","03:41:34","--","--"
"Running","2026-08-11 19:38:07","false","Z2 60min","11,54","827","01:00:54","138","149","3,3","176","--","5:16","--","--","--","51","50","--","107,68","6,8","7,5","268","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:00:54","01:00:54","--","--"
"Cycling","2026-08-11 13:35:51","false","Vilnius Cycling","6,91","176","00:25:31","99","124","0,6","--","--","3:41","--","--","--","88","79","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:15","05:30:14","--","--"
"Tennis V2","2026-08-11 11:25:03","false","Tennis training ","0,30","401","00:54:48","104","153","1,6","20","--","179:12","--","--","--","--","--","--","28,50","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:56","00:54:48","--","--"
"Cycling","2026-08-10 20:37:15","false","Vilnius Cycling","1,60","58","00:05:56","112","131","0,4","--","--","3:41","--","--","--","22","12","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:01","00:05:56","--","--"
"Tennis V2","2026-08-10 19:08:46","false","Tennis","0,79","755","01:26:58","115","151","2,4","23","--","110:22","--","--","--","--","--","--","38,71","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:13","01:28:12","--","--"
"Cycling","2026-08-10 18:53:48","false","Vilnius Cycling","1,71","48","00:05:15","107","120","0,3","--","--","3:05","--","--","--","7","18","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:51","00:05:51","--","--"
"Cycling","2026-08-07 10:36:14","false","Vilnius Cycling","1,52","41","00:04:50","104","121","0,2","--","--","3:10","--","--","--","15","7","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:47","00:04:50","--","--"
"Tennis V2","2026-08-07 09:24:48","false","Tennis sparring","0,50","532","01:11:04","107","144","2,0","21","--","142:27","--","--","--","--","--","--","33,28","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:24","01:11:04","--","--"
"Cycling","2026-08-07 08:49:56","false","Vilnius Cycling","1,68","41","00:05:10","104","117","0,2","--","--","3:05","--","--","--","12","20","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:47","00:05:25","--","--"
"Cycling","2026-08-06 09:46:57","false","Vilnius Cycling","6,74","147","00:25:00","92","122","0,4","--","--","3:42","--","--","--","54","58","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:34","03:21:34","--","--"
"Cycling","2026-08-05 21:18:39","false","Vilnius Cycling","7,18","113","00:24:09","84","101","0,2","--","--","3:21","--","--","--","34","34","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:23:54","00:25:09","--","--"
"Tennis V2","2026-08-05 19:15:27","false","Tennis","0,46","773","01:55:51","103","175","2,3","19","--","252:31","--","--","--","--","--","--","20,57","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:30","02:01:27","--","--"
"Cycling","2026-08-05 18:48:55","false","Vilnius Cycling","6,95","155","00:17:39","109","121","0,8","--","--","2:32","--","--","--","38","44","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:36","00:19:27","--","--"
"Running","2026-08-05 08:52:48","false","Vilnius - Changing Tempo 6x1500","12,73","912","01:04:38","144","171","3,9","165","--","5:04","--","--","--","40","32","--","115,47","6,2","7,2","262","--","--","--","--","--","--","--","--","--","No","--","26","--","--","--","--","--","01:03:59","01:04:38","--","--"
"Cycling","2026-08-04 20:00:48","false","Vilnius Cycling","1,98","30","00:06:59","80","99","0,0","--","--","3:31","--","--","--","6","50","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:51","00:07:03","--","--"
"Strength Training","2026-08-04 19:07:06","false","Strength","0,00","84","00:12:07","94","130","0,3","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:07","00:12:07","--","--"
"Indoor Cardio","2026-08-04 18:38:51","false","ROXFIT(3)","0,00","289","00:24:35","130","164","2,5","--","--","--","--","--","--","0","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","9","--","--","--","--","--","00:24:35","00:24:36","--","--"
"Cycling","2026-08-04 18:23:33","false","Vilnius Cycling","1,39","28","00:04:41","90","99","0,1","--","--","3:22","--","--","--","8","3","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:35","00:05:13","--","--"
"Cycling","2026-08-04 07:45:49","false","Vilnius Cycling","3,63","106","00:14:22","101","125","0,5","--","--","3:57","--","--","--","58","13","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:09","09:23:27","--","--"
"Tennis V2","2026-08-03 19:19:55","false","Tennis","0,57","648","01:11:00","120","161","2,5","27","--","125:18","--","--","--","--","--","--","29,38","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:34","01:11:00","--","--"
"Tennis V2","2026-08-03 10:09:16","false","Tennis","0,39","520","01:31:25","93","138","1,3","15","--","234:44","--","--","--","--","--","--","28,00","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:21","01:34:46","--","--"
"Running","2026-08-02 09:45:49","false","Vilnius Running","8,22","563","00:42:06","131","143","3,0","177","--","5:07","--","--","--","40","28","--","110,13","6,6","7,5","268","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:42:05","00:42:20","--","--"
"Rowing V2","2026-08-01 15:29:52","false","Trakai Rowing","2,19","156","00:43:41","77","112","0,1","--","--","19:54","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","5","--","--","--","--","--","00:35:50","00:47:03","--","--"
"Cycling","2026-08-01 13:05:41","false","Vilnius Cycling","4,98","130","00:13:48","161","230","1,7","--","--","2:46","--","--","--","35","97","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:13:32","00:14:31","--","--"
"Tennis V2","2026-08-01 11:13:23","false","Tennis","0,53","398","01:25:01","91","145","0,5","22","--","160:15","--","--","--","--","--","--","28,22","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:38","01:27:54","--","--"
"Cycling","2026-08-01 10:32:47","false","Vilnius Cycling","5,08","141","00:18:16","106","139","0,8","--","--","3:35","--","--","--","92","24","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:18:07","00:18:16","--","--"
"Strength Training","2026-07-31 17:26:05","false","Strength","0,00","333","01:01:20","92","142","1,4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:01:20","01:01:20","--","--"
"Tennis V2","2026-07-31 09:20:07","false","Tennis","1,71","1178","02:45:30","111","162","2,6","28","--","96:53","--","--","--","--","--","--","36,54","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:29","02:45:30","--","--"
"Cycling","2026-07-30 09:46:29","false","Vilnius Cycling","7,37","176","00:25:43","97","129","0,8","--","--","3:29","--","--","--","74","62","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:25:16","04:24:42","--","--"
"Indoor Running","2026-07-29 17:59:46","false","Indoor Running","2,88","611","00:47:29","138","175","3,4","78","--","16:30","--","--","--","--","--","--","72,40","15,6","10,3","435","--","--","--","--","--","--","--","--","--","No","--","10","--","--","--","--","--","00:32:24","00:50:41","--","--"
"Tennis V2","2026-07-29 10:00:07","false","Tennis training ","0,63","756","02:08:20","97","160","2,1","16","--","205:45","--","--","--","--","--","--","30,25","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:22","02:08:20","--","--"
"Cycling","2026-07-28 21:15:06","false","Vilnius Cycling","2,13","25","00:07:24","75","84","0,0","--","--","3:28","--","--","--","11","51","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:40","00:07:48","--","--"
"Indoor Cardio","2026-07-28 19:27:21","false","Cardio","0,00","393","00:47:40","109","161","2,2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","11","--","--","--","--","--","00:47:40","00:47:40","--","--"
"Cycling","2026-07-28 19:14:46","false","Vilnius Cycling","2,25","75","00:09:55","102","122","0,4","--","--","4:24","--","--","--","51","4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:36","00:10:48","--","--"
"Indoor Running","2026-07-27 19:04:26","false","Hyrox group ","1,93","538","00:38:28","145","170","3,4","67","--","19:56","--","--","--","--","--","--","84,07","8,9","8,4","439","--","--","--","--","--","--","--","--","--","No","--","9","--","--","--","--","--","00:23:27","00:44:07","--","--"
"Running","2026-07-26 14:06:54","false","Vilnius Running","12,84","898","01:08:21","136","145","3,3","180","--","5:19","--","--","--","75","79","--","104,30","6,4","6,9","268","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:08:21","01:08:21","--","--"
"Walking","2026-07-24 21:45:00","false","Walking","0,00","93","01:00:13","59","74","0,0","4","--","16666:39","--","--","--","--","--","--","1,57","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:00:06","01:00:13","--","--"
"Indoor Running","2026-07-24 17:05:30","false","Hyrox group ","1,94","471","00:40:56","130","172","3,0","60","--","21:04","--","--","--","--","--","--","73,81","5,6","4,2","448","--","--","--","--","--","--","--","--","--","No","--","5","--","--","--","--","--","00:21:20","00:43:59","--","--"
"Running","2026-07-24 09:01:06","false","Recovery run 5km","5,50","375","00:30:08","124","139","2,3","176","--","5:28","--","--","--","23","27","--","103,96","7,0","7,5","268","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:30:08","00:30:08","--","--"
"Tennis V2","2026-07-23 17:26:26","false","Tennis","0,87","830","01:41:22","114","156","2,3","25","--","117:22","--","--","--","--","--","--","33,83","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:51","01:41:22","--","--"
"Cycling","2026-07-23 09:43:19","false","Vilnius Cycling","7,21","198","00:26:05","101","127","0,7","--","--","3:37","--","--","--","72","60","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:23:38","05:59:36","--","--"
"Tennis V2","2026-07-22 09:59:37","false","Tennis","0,25","459","01:05:13","102","148","1,9","14","--","256:24","--","--","--","--","--","--","28,95","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:15","01:05:13","--","--"
"Tennis V2","2026-07-26 09:03:50","false","Tomas Stulpinas 🎾7/6(2) 6/4","1,06","669","01:44:16","101","146","1,9","30","--","98:37","--","--","--","--","--","--","34,12","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:28","01:44:16","--","--"
"Cycling","2026-07-25 09:56:23","false","Vilnius Cycling","18,89","321","01:09:36","84","122","0,5","--","--","3:41","--","--","--","120","112","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:06:11","10:47:49","--","--"
"Running","2026-07-21 09:27:02","false","Palanga - Changing Tempo 6x1500","14,38","1045","01:14:21","140","170","3,9","171","--","5:10","--","--","--","16","15","--","110,93","6,6","7,3","254","--","--","--","--","--","--","--","--","--","No","--","26","--","--","--","--","--","01:14:11","01:14:36","--","--"
"Treadmill Running","2026-07-18 18:55:10","false","Treadmill Running","5,57","322","00:30:24","127","135","1,8","178","--","5:27","--","--","--","--","--","--","103,35","6,4","6,8","274","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:30:17","00:30:24","--","--"
"Strength Training","2026-07-18 18:13:15","false","Strength","0,00","240","00:37:53","100","158","1,7","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:37:53","00:37:53","--","--"
"Indoor Rowing","2026-07-18 17:44:00","false","Indoor Rowing","2,00","107","00:08:03","139","153","1,5","--","--","4:01","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:03","00:08:03","--","--"
"Cycling","2026-07-17 12:33:30","false","Palanga Cycling","3,22","67","00:10:10","99","109","0,2","--","--","3:09","--","--","--","8","12","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:03","00:16:10","--","--"
"Strength Training","2026-07-17 12:17:30","false","Strength","0,00","74","00:15:03","91","138","0,2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:03","00:15:03","--","--"
"Cycling","2026-07-17 12:06:52","false","Palanga Cycling","3,16","54","00:09:40","92","104","0,1","--","--","3:03","--","--","--","10","5","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:37","00:09:40","--","--"
"Inline Skating","2026-07-14 17:21:10","false","Palanga Inline Skating","10,04","208","00:39:45","99","114","0,4","--","--","3:57","--","--","--","11","9","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:39:34","00:39:45","--","--"
"Cycling","2026-07-11 12:22:43","false","Recovery ride","5,49","84","00:21:03","84","97","0,2","--","--","3:50","--","--","--","32","25","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:58","00:35:44","--","--"
"Cycling","2026-07-11 08:17:54","false","Nida Z2 ride","101,48","2509","03:26:36","128","150","3,7","--","--","2:02","--","--","--","550","545","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","03:26:31","04:00:30","--","--"
"Treadmill Running","2026-07-20 10:49:19","false","Treadmill Running","2,76","135","00:15:18","118","130","0,6","172","--","5:33","--","--","--","--","--","--","105,36","6,8","7,2","277","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:56","00:15:18","--","--"
"Strength Training","2026-07-20 09:56:30","false","Sled push-pull, kettlebells, bench press, WBx100 (3:30min)","0,00","406","00:51:53","116","164","2,0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:48:11","00:51:53","--","--"
"Treadmill Running","2026-07-20 09:34:17","false","Treadmill Running","4,04","262","00:19:28","143","157","2,3","181","--","4:49","--","--","--","--","--","--","113,41","6,1","7,1","260","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:19:21","00:19:28","--","--"
"Tennis V2","2026-07-19 09:10:06","false","Povilas🎾4/6 4/6","1,01","646","01:52:11","104","149","0,9","26","--","111:06","--","--","--","--","--","--","34,30","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:26","01:52:11","--","--"
"Running","2026-07-16 17:35:17","false","Palanga - 16x400m Speed","10,72","735","00:55:44","139","170","3,3","164","--","5:12","--","--","--","30","28","--","114,81","6,6","7,5","256","--","--","--","--","--","--","--","--","--","No","--","34","--","--","--","--","--","00:55:27","00:55:44","--","--"
"Tennis V2","2026-07-16 08:01:06","false","Tennis","0,31","363","01:01:43","104","145","0,9","17","--","198:24","--","--","--","--","--","--","29,42","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:16","01:01:43","--","--"
"Inline Skating","2026-07-15 19:44:22","false","Palanga Inline Skating","12,00","318","00:52:12","105","146","0,5","--","--","4:21","--","--","--","11","5","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:27:04","01:34:52","--","--"
"Strength Training","2026-07-15 17:59:01","false","Strength","0,00","356","00:45:43","116","169","2,1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:45:43","00:45:43","--","--"
"Cycling","2026-07-15 10:42:11","false","Palanga Cycling","6,29","104","00:20:58","86","97","0,2","--","--","3:20","--","--","--","9","11","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:57","00:22:11","--","--"
"Tennis V2","2026-07-15 09:10:48","false","Tennis","1,30","355","01:26:10","90","135","0,3","33","--","66:24","--","--","--","--","--","--","45,09","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:49","01:26:10","--","--"
"Cycling","2026-07-15 08:36:28","false","Palanga Cycling","6,59","109","00:22:20","87","101","0,2","--","--","3:23","--","--","--","18","10","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:22:16","00:26:54","--","--"
"Tennis V2","2026-07-14 08:11:18","false","Tennis","0,25","328","00:49:43","108","152","1,1","14","--","198:24","--","--","--","--","--","--","34,96","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:34","00:49:43","--","--"
"Strength Training","2026-07-13 17:06:32","false","Strength","0,00","497","01:10:37","111","164","1,9","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:10:37","01:10:37","--","--"
"Tennis V2","2026-07-13 14:34:23","false","Tennis","0,22","108","00:27:42","86","145","0,4","16","--","128:12","--","--","--","--","--","--","48,92","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:02:51","00:27:42","--","--"
"Cycling","2026-07-12 20:28:42","false","Palanga Cycling","12,78","221","00:49:06","86","114","0,3","--","--","3:50","--","--","--","17","21","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:48:54","03:21:46","--","--"
"Running","2026-07-12 14:09:28","false","Palanga Running","7,40","497","00:41:23","130","139","2,3","176","--","5:35","--","--","--","12","13","--","102,13","7,0","7,3","274","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:41:19","00:41:38","--","--"
"Strength Training","2026-07-12 13:13:20","false","Strength","0,00","263","00:51:46","97","158","0,9","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:51:46","00:51:46","--","--"
"Running","2026-07-12 12:30:52","false","Palanga Running","6,26","415","00:33:04","132","140","2,3","176","--","5:17","--","--","--","13","6","--","106,52","6,3","6,9","272","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:33:02","00:33:12","--","--"
"Cycling","2026-07-12 10:09:16","false","Palanga Cycling","6,56","123","00:20:48","94","110","0,3","--","--","3:10","--","--","--","11","12","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:41","00:25:48","--","--"
"Tennis V2","2026-07-12 09:09:33","false","2/6🎾Deividas Mikaliūnas ","0,37","309","00:51:01","104","140","0,6","24","--","138:53","--","--","--","--","--","--","30,30","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:09","00:51:01","--","--"
"Cycling","2026-07-12 08:39:50","false","Palanga Cycling","6,38","127","00:21:34","96","114","0,3","--","--","3:22","--","--","--","14","9","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:21:31","00:22:53","--","--"
"Running","2026-07-08 10:17:05","false","Z2 10km","10,11","491","00:50:08","140","156","2,2","180","--","4:57","--","--","--","47","44","--","111,85","6,3","7,3","264","--","--","--","--","--","--","--","--","--","No","--","2","--","--","--","--","--","00:50:08","00:50:08","--","--"
"Tennis V2","2026-07-07 16:30:03","false","Tennis","0,71","544","01:30:32","109","162","1,2","25","--","128:12","--","--","--","--","--","--","31,00","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:50","01:30:32","--","--"
"Cycling","2026-07-05 17:48:00","false","Vilnius Cycling","4,44","82","00:18:28","86","110","0,1","--","--","4:09","--","--","--","49","42","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:32","00:49:52","--","--"
"Running","2026-07-05 10:33:36","false","Vilnius - Threshold Endurance","14,33","986","01:09:07","150","172","3,9","180","--","4:49","--","--","--","78","81","--","114,65","6,2","7,3","264","--","--","--","--","--","--","--","--","--","No","--","15","--","--","--","--","--","01:09:03","01:09:07","--","--"
"Tennis V2","2026-07-07 10:03:53","false","Tennis","0,18","366","01:34:12","87","152","0,3","10","--","520:49","--","--","--","--","--","--","20,32","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:18","01:34:12","--","--"
"Cycling","2026-07-06 13:09:31","false","Vilnius Cycling","5,52","108","00:17:15","100","116","0,4","--","--","3:07","--","--","--","70","80","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:51","00:18:19","--","--"
"Other","2026-07-06 12:29:25","false","Sauna","0,00","43","00:15:45","76","130","0,0","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:45","00:15:45","--","--"
"Strength Training","2026-07-06 11:26:52","false","Strength ","0,00","437","00:52:44","121","164","2,2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:52:44","00:52:44","--","--"
"Cycling","2026-07-06 10:56:50","false","Vilnius Cycling","5,25","90","00:15:25","97","120","0,3","--","--","2:56","--","--","--","34","29","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:22","00:17:58","--","--"
"Strength Training","2026-07-04 13:27:09","false","Strength","0,00","177","00:57:58","80","141","0,3","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:57:58","00:57:58","--","--"
"Tennis V2","2026-06-28 08:14:05","false","Sparring 🎾Povilas ","1,45","1104","02:48:12","104","160","2,1","28","--","115:44","--","--","--","--","--","--","30,89","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:22:09","02:52:56","--","--"
"Strength Training","2026-06-27 18:29:43","false","Strength","0,00","39","00:08:43","80","115","0,1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:43","00:08:43","--","--"
"Cycling","2026-06-27 18:12:12","false","Indoor Cycling","0,00","114","00:10:01","126","136","1,4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:01","00:10:01","--","--"
"Indoor Rowing","2026-06-27 17:13:45","false","Indoor Rowing","0,00","353","00:54:12","124","165","2,2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","13","--","--","--","--","--","00:54:12","00:54:12","--","--"
"Tennis V2","2026-06-27 08:08:27","false","Povilas🎾training","1,12","862","02:07:50","105","147","2,0","29","--","114:09","--","--","--","--","--","--","30,38","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:54","02:07:50","--","--"
"Tennis V2","2026-06-26 12:57:51","false","Tennis training","0,32","475","01:02:55","108","154","2,1","18","--","198:24","--","--","--","--","--","--","27,78","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:35","01:02:55","--","--"
"Tennis V2","2026-06-25 10:07:00","false","Tennis training","0,18","560","01:12:23","107","155","2,1","11","--","406:30","--","--","--","--","--","--","22,31","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:20","01:12:23","--","--"
"Tennis V2","2026-06-24 16:46:31","false","Tennis training ","4,54","516","01:36:49","97","141","0,7","74","--","21:20","--","--","--","--","--","--","63,25","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:05:08","01:36:49","--","--"
"Running","2026-06-23 11:58:41","false","Threshold 3x blocks ","6,67","433","00:28:57","143","161","3,0","181","--","4:20","--","--","--","46","22","--","127,12","5,7","7,5","258","--","--","--","--","--","--","--","--","--","No","--","2","--","--","--","--","--","00:28:56","00:51:28","--","--"
"Treadmill Running","2026-06-19 17:51:52","false","30min Z2 under fatigue ","5,82","385","00:30:10","134","140","2,4","178","--","5:11","--","--","--","--","--","--","111,87","6,4","7,4","263","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:30:10","00:30:10","--","--"
"Indoor Running","2026-06-19 17:00:03","false","Hyrox group ","2,57","521","00:46:06","132","169","3,1","71","--","17:54","--","--","--","--","--","--","69,95","12,2","8,6","415","--","--","--","--","--","--","--","--","--","No","--","7","--","--","--","--","--","00:29:16","00:49:27","--","--"
"Tennis V2","2026-07-02 13:16:57","false","Tennis","0,23","188","00:42:10","93","130","0,4","18","--","181:09","--","--","--","--","--","--","31,21","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:39","00:42:10","--","--"
"Running","2026-07-02 09:00:13","false","Palanga Running","5,47","368","00:35:41","104","136","1,7","170","--","6:31","--","--","--","14","7","--","90,60","7,9","7,2","287","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:35:39","00:41:15","--","--"
"Tennis V2","2026-07-01 08:16:22","false","Tennis","5,22","413","02:05:38","101","151","0,5","66","--","24:03","--","--","--","--","--","--","62,56","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:13:19","02:05:38","--","--"
"Tennis V2","2026-06-30 12:45:30","false","Tennis","0,98","735","01:39:25","124","176","2,2","30","--","101:37","--","--","--","--","--","--","32,69","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:29","01:39:25","--","--"
"Tennis V2","2026-06-30 11:05:44","false","Tennis","0,30","690","01:05:33","125","203","3,0","18","--","216:27","--","--","--","--","--","--","25,17","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:25","01:05:33","--","--"
"Cycling","2026-06-29 10:57:45","false","Palanga Cycling","2,37","38","00:09:34","76","90","0,1","--","--","4:02","--","--","--","3","4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:27","00:09:54","--","--"
"Strength Training","2026-06-29 09:19:55","false","Upper body strength ","0,00","339","00:38:34","111","157","2,1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:38:34","00:38:34","--","--"
"Cycling","2026-06-29 08:43:17","false","Palanga Cycling","7,09","125","00:24:05","91","106","0,3","--","--","3:23","--","--","--","22","11","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:23:56","00:24:43","--","--"
"Strength Training","2026-06-22 09:00:28","false","Strength","0,00","104","00:30:45","75","111","0,1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:30:45","01:06:09","--","--"
"Cycling","2026-06-21 18:14:04","false","Vilnius Cycling","7,59","112","00:33:22","76","101","0,1","--","--","4:23","--","--","--","34","38","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:30:33","01:41:52","--","--"
"Tennis V2","2026-06-21 14:02:41","false","Tennis","0,86","997","01:46:54","123","160","2,8","28","--","124:22","--","--","--","--","--","--","28,42","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:42","01:46:54","--","--"
"Running","2026-06-21 10:01:43","false","Recovery w/ Andrius","7,51","514","00:48:12","109","125","2,2","168","--","6:25","--","--","--","44","45","--","93,03","8,1","7,7","288","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:48:10","00:48:16","--","--"
"Cycling","2026-06-18 21:33:53","false","Vilnius Cycling","2,63","48","00:10:29","83","99","0,1","--","--","3:59","--","--","--","24","22","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:09","00:30:39","--","--"
"Cycling","2026-06-18 17:44:41","false","Vilnius Cycling","1,41","32","00:06:43","84","114","0,1","--","--","4:46","--","--","--","8","13","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:22","00:06:43","--","--"
"Tennis V2","2026-06-18 16:05:37","false","Artūras Bartkus🎾 6/3 6/2","0,72","634","01:30:20","106","150","1,9","26","--","124:22","--","--","--","--","--","--","30,58","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:11:05","01:30:20","--","--"
"Cycling","2026-06-18 15:55:15","false","Vilnius Cycling","1,69","44","00:04:48","112","128","0,3","--","--","2:51","--","--","--","10","23","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:33","00:05:08","--","--"
"Tennis V2","2026-06-18 12:30:52","false","Tennis training ","0,31","408","01:27:12","89","134","0,6","16","--","282:29","--","--","--","--","--","--","21,44","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:11","01:27:12","--","--"
"Other","2026-06-17 18:55:16","false","Sauna","0,00","66","00:15:37","87","230","0,2","1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:37","00:15:37","--","--"
"Indoor Running","2026-06-17 18:01:17","false","Hyrox group ","1,87","414","00:42:16","118","159","2,3","63","--","22:33","--","--","--","--","--","--","70,00","13,0","9,2","504","--","--","--","--","--","--","--","--","--","No","--","6","--","--","--","--","--","00:23:43","00:46:43","--","--"
"Strength Training","2026-06-17 09:17:29","false","Strength","0,00","121","00:36:23","78","129","0,1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:36:23","00:36:23","--","--"
"Tennis V2","2026-06-16 10:21:55","false","Tennis","0,30","420","01:51:12","80","124","0,2","12","--","370:22","--","--","--","--","--","--","22,68","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:00","01:51:12","--","--"
"Indoor Running","2026-06-15 18:59:55","false","Hyrox group","2,42","569","00:46:41","135","167","3,1","68","--","19:17","--","--","--","--","--","--","68,54","10,6","8,0","445","--","--","--","--","--","--","--","--","--","No","--","10","--","--","--","--","--","00:30:35","00:50:55","--","--"
"Running","2026-06-15 10:03:22","false","Vilnius - Changing Tempo 6x1500","13,17","934","01:07:09","142","168","3,8","168","--","5:05","--","--","--","36","39","--","114,06","6,4","7,4","256","--","--","--","--","--","--","--","--","--","No","--","26","--","--","--","--","--","01:07:01","01:07:09","--","--"
"Tennis V2","2026-06-14 19:00:44","false","Tennis","0,85","508","01:14:33","107","146","1,6","33","--","88:11","--","--","--","--","--","--","34,59","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:11:56","01:14:33","--","--"
"Cycling","2026-06-14 14:28:23","false","Vilnius Cycling","8,88","139","00:38:33","77","105","0,1","--","--","4:20","--","--","--","77","73","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:37:14","01:04:38","--","--"
"Running","2026-06-14 09:41:12","false","Recovery 30min","5,46","367","00:30:00","122","132","2,2","175","--","5:29","--","--","--","20","16","--","104,07","6,9","7,4","273","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:30:00","00:30:00","--","--"
"Cycling","2026-06-13 22:06:26","false","Vilnius Cycling","7,33","179","00:26:00","101","120","0,6","--","--","3:32","--","--","--","50","41","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:37","00:26:49","--","--"
"Cycling","2026-06-13 19:44:45","false","Vilnius Cycling","5,27","138","00:18:21","104","128","0,7","--","--","3:29","--","--","--","34","43","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:53","00:48:52","--","--"
"Other","2026-06-13 13:52:30","false","Sauna","0,00","79","00:14:56","89","143","0,2","15","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:56","00:14:56","--","--"
"Trail Running","2026-06-13 11:32:50","false","Marijampolis Trail Running","10,12","1110","01:30:36","139","170","3,5","106","--","8:57","--","--","--","212","204","--","100,01","8,8","8,5","278","--","--","--","--","--","--","--","--","--","No","--","11","--","--","--","--","--","01:11:28","01:30:36","--","--"
"Cycling","2026-06-12 17:18:10","false","Vilnius Cycling","3,08","66","00:12:10","88","113","0,2","--","--","3:57","--","--","--","11","35","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:09:29","00:27:19","--","--"
"Cycling","2026-06-12 10:41:34","false","Vilnius Cycling","3,29","110","00:14:16","103","125","0,6","--","--","4:20","--","--","--","55","14","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:13:51","00:15:26","--","--"
"Other","2026-06-11 20:08:56","false","Sauna","0,00","76","00:14:09","95","230","0,3","4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:14:09","00:14:09","--","--"
"Tennis V2","2026-06-11 18:02:52","false","Šarūnas Babkauskas 6/7(3) 2/6","3,99","836","01:43:23","119","156","2,4","63","--","25:55","--","--","--","--","--","--","61,54","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:53:47","01:43:23","--","--"
"Cycling","2026-06-11 08:40:24","false","Vilnius Cycling","6,81","165","00:26:02","96","126","0,6","--","--","3:49","--","--","--","65","58","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:24:25","06:37:35","--","--"
"Other","2026-06-10 19:10:33","false","Sauna","0,00","76","00:18:05","82","230","0,2","2","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:18:05","00:18:05","--","--"
"Indoor Running","2026-06-10 18:01:00","false","Indoor Running","2,34","569","00:45:35","136","168","3,1","67","--","19:28","--","--","--","--","--","--","77,35","11,8","11,8","497","--","--","--","--","--","--","--","--","--","No","--","5","--","--","--","--","--","00:28:59","00:48:39","--","--"
"Cycling","2026-06-10 12:42:23","false","Vilnius Cycling","6,57","175","00:21:54","105","127","0,7","--","--","3:20","--","--","--","58","59","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:21:18","04:43:01","--","--"
"Running","2026-06-10 08:35:56","false","Vilnius - 5. 10x400m Speed","7,74","604","00:40:35","148","175","3,5","162","--","5:14","--","--","--","24","24","--","115,31","7,2","8,0","229","--","--","--","--","--","--","--","--","--","No","--","22","--","--","--","--","--","00:40:21","00:40:35","--","--"
"Cycling","2026-06-07 18:19:25","false","Vilnius Cycling","7,83","163","00:22:20","101","122","0,6","--","--","2:51","--","--","--","42","57","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:22:08","00:22:48","--","--"
"Strength Training","2026-06-07 17:05:09","false","Strength","0,00","113","00:08:49","128","158","1,6","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:49","00:08:49","--","--"
"Cycling","2026-06-07 12:10:55","false","Vilnius Cycling","7,80","195","00:29:29","96","130","0,9","--","--","3:47","--","--","--","70","38","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:29:14","03:03:01","--","--"
"Other","2026-06-07 10:10:09","false","Sauna","0,00","294","01:33:55","73","127","0,2","1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","3","--","--","--","--","--","01:33:55","01:33:55","--","--"
"Running","2026-06-07 08:11:48","false","Vilnius Running","11,08","781","01:00:18","125","143","3,0","174","--","5:26","--","--","--","44","42","--","104,98","8,1","8,6","255","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:00:18","01:00:30","--","--"
"Cycling","2026-06-07 07:47:57","false","Vilnius Cycling","4,50","114","00:11:40","113","127","0,9","--","--","2:35","--","--","--","28","24","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:11:36","00:12:59","--","--"
"Cycling","2026-06-06 17:56:36","false","Vilnius Cycling","10,96","154","00:48:35","74","97","0,1","--","--","4:26","--","--","--","73","76","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:46:47","00:50:07","--","--"
"Tennis V2","2026-06-09 10:43:22","false","Tennis","0,27","375","01:05:52","94","137","0,7","13","--","238:05","--","--","--","--","--","--","32,38","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:03:45","01:05:52","--","--"
"Indoor Running","2026-06-08 19:08:10","false","Indoor Running","2,10","525","00:37:45","144","175","3,3","69","--","17:57","--","--","--","--","--","--","67,94","9,9","9,7","441","--","--","--","--","--","--","--","--","--","No","--","4","--","--","--","--","--","00:24:59","00:42:23","--","--"
"Tennis V2","2026-06-08 09:32:39","false","Tennis","1,04","974","02:00:17","113","168","2,5","26","--","114:56","--","--","--","--","--","--","32,86","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:13:35","02:00:17","--","--"
"Other","2026-06-05 18:19:23","false","Sauna","0,00","97","00:22:19","82","110","0,2","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:22:19","00:22:19","--","--"
"Indoor Running","2026-06-05 17:03:27","false","Indoor Running","2,68","558","00:45:05","137","167","3,0","75","--","16:48","--","--","--","--","--","--","70,27","10,9","7,1","398","--","--","--","--","--","--","--","--","--","No","--","8","--","--","--","--","--","00:30:27","00:48:53","--","--"
"Cycling","2026-06-05 10:53:21","false","Vilnius Cycling","5,02","147","00:18:47","103","128","0,8","--","--","3:44","--","--","--","50","53","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:17:44","00:53:11","--","--"
"Running","2026-06-05 09:04:08","false","Z2 50min","9,31","670","00:51:16","131","147","2,9","177","--","5:30","--","--","--","40","41","--","102,60","6,9","7,2","274","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:51:16","00:51:51","--","--"
"Running","2026-06-03 17:28:58","false","Amsterdam Running","11,04","839","00:54:48","147","162","3,8","175","--","4:57","--","--","--","55","60","--","116,21","7,3","8,4","235","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:53:29","00:56:39","--","--"
"Strength Training","2026-06-02 21:04:12","false","Strength","0,00","256","00:50:14","89","130","0,5","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:50:14","00:50:14","--","--"
"Indoor Cardio","2026-06-01 19:31:14","false","Cardio","0,00","641","01:14:16","115","168","2,3","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","9","--","--","--","--","--","01:14:16","01:14:16","--","--"
"Running","2026-05-31 17:39:45","false","Recovery 30min","5,54","397","00:33:56","121","134","2,1","173","--","6:07","--","--","--","21","20","--","94,17","7,2","6,9","289","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:33:56","00:33:56","--","--"
"Yoga","2026-05-30 11:36:06","false","Yoga","0,00","19","00:02:01","110","119","0,1","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:02:01","00:02:01","--","--"
"Indoor Running","2026-05-30 10:10:06","false","Hyrox race Riga 1:14:56","9,75","1223","01:15:06","161","177","4,9","123","--","7:42","--","--","--","--","--","--","105,60","8,5","8,1","327","--","--","--","--","--","--","--","--","--","No","--","18","--","--","--","--","--","01:03:14","01:15:06","--","--"
"Yoga","2026-05-30 09:40:07","false","Yoga","0,00","215","00:19:25","124","161","2,0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:19:25","00:19:25","--","--"
"Cycling","2026-05-29 08:30:39","false","Vilnius Cycling","5,74","152","00:24:47","93","125","0,5","--","--","4:19","--","--","--","50","49","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:58","01:12:13","--","--"
"Strength Training","2026-05-28 17:26:30","false","Strength","0,00","128","00:19:21","96","134","0,6","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:19:21","00:19:21","--","--"
"Cycling","2026-05-28 08:45:39","false","Vilnius Cycling","6,62","195","00:23:08","106","128","0,9","--","--","3:29","--","--","--","79","77","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:51","06:09:56","--","--"
"Running","2026-05-26 18:52:09","false","Z2 20min + 3x30s strides","5,00","354","00:25:27","136","164","2,7","176","--","5:05","--","--","--","25","19","--","110,80","6,3","7,2","275","--","--","--","--","--","--","--","--","--","No","--","9","--","--","--","--","--","00:25:25","00:25:27","--","--"
"Cycling","2026-05-26 12:48:20","false","Vilnius Cycling","7,06","189","00:24:11","105","129","0,8","--","--","3:25","--","--","--","80","82","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:23:37","05:24:26","--","--"
"Tennis V2","2026-05-25 19:09:38","false","Tennis","0,49","421","00:52:46","112","155","1,8","28","--","107:31","--","--","--","--","--","--","33,85","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:49","00:52:46","--","--"
"Cycling","2026-05-24 10:16:41","false","Indoor Cycling","7,70","175","00:20:02","111","121","0,9","--","--","2:36","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:02","00:20:02","--","--"
"Indoor Running","2026-05-24 09:04:33","false","Hyrox sim 800m runs","8,24","993","01:04:10","156","170","4,3","117","--","7:47","--","--","--","--","--","--","88,51","10,6","8,3","342","--","--","--","--","--","--","--","--","--","No","--","17","--","--","--","--","--","00:52:35","01:04:10","--","--"
"Cycling","2026-05-23 20:29:49","false","Vilnius Cycling","3,65","116","00:15:20","102","127","0,6","--","--","4:12","--","--","--","55","52","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:13:35","00:38:40","--","--"
"Inline Skating","2026-05-23 15:33:58","false","Vilnius Inline Skating","9,62","304","00:46:08","99","163","0,7","--","--","4:47","--","--","--","51","49","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:42:02","01:00:42","--","--"
"Running","2026-05-22 20:08:20","false","Z2 45min","8,75","603","00:44:15","136","148","3,1","177","--","5:03","--","--","--","36","38","--","111,46","6,0","6,9","274","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:44:15","00:44:15","--","--"
"Cycling","2026-05-22 17:35:41","false","Vilnius Cycling","6,14","161","00:20:23","105","129","0,7","--","--","3:19","--","--","--","65","68","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:18:41","00:37:36","--","--"
"Tennis V2","2026-05-21 19:29:45","false","Tennis","0,80","595","01:22:10","112","157","2,1","27","--","103:31","--","--","--","--","--","--","35,25","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:10:21","01:22:10","--","--"
"Cycling","2026-05-21 08:47:05","false","Vilnius Cycling","6,85","194","00:23:31","106","134","1,2","--","--","3:25","--","--","--","60","61","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:21:23","09:26:16","--","--"
"Indoor Running","2026-05-20 18:02:07","false","Hyrox group","2,26","547","00:43:51","141","171","3,1","66","--","19:24","--","--","--","--","--","--","75,50","12,4","8,8","444","--","--","--","--","--","--","--","--","--","No","--","8","--","--","--","--","--","00:26:34","00:47:53","--","--"
"Cycling","2026-05-20 11:09:09","false","Vilnius Cycling","5,90","152","00:19:37","104","135","1,3","--","--","3:19","--","--","--","68","61","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:19:01","06:03:54","--","--"
"Tennis V2","2026-05-20 09:30:18","false","Tennis","0,92","798","01:29:41","121","163","2,5","29","--","97:27","--","--","--","--","--","--","35,41","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:12:46","01:29:41","--","--"
"Cycling","2026-05-20 09:04:22","false","Vilnius Cycling","5,50","154","00:17:01","113","135","1,3","--","--","3:05","--","--","--","46","52","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:14","00:18:17","--","--"
"Other","2026-05-19 19:39:30","false","Sauna","0,00","103","00:16:00","96","121","0,4","6","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:16:00","00:16:00","--","--"
"Tennis V2","2026-05-19 18:31:45","false","Tennis","0,50","444","01:00:00","109","145","1,9","26","--","119:54","--","--","--","--","--","--","31,75","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:39","01:00:00","--","--"
"Other","2026-05-18 20:15:53","false","Sauna","0,00","69","00:15:07","83","101","0,1","0","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:15:07","00:15:07","--","--"
"Indoor Running","2026-05-18 18:56:00","false","Indoor Running","3,04","642","00:51:40","138","173","3,4","73","--","16:58","--","--","--","--","--","--","81,90","11,8","9,9","478","--","--","--","--","--","--","--","--","--","No","--","8","--","--","--","--","--","00:32:39","00:52:53","--","--"
"Other","2026-05-17 19:11:39","false","Sauna","0,00","200","00:57:09","77","195","0,4","3","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","3","--","--","--","--","--","00:57:09","00:57:09","--","--"
"Cycling","2026-05-17 15:26:27","false","Vilnius Cycling","32,33","753","01:15:42","109","132","2,5","--","--","2:20","--","--","--","267","267","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:14:44","01:17:14","--","--"
"Indoor Running","2026-05-15 16:54:59","false","Hyrox group ","2,58","536","00:56:46","120","165","2,8","65","--","21:57","--","--","--","--","--","--","69,99","11,2","7,2","431","--","--","--","--","--","--","--","--","--","No","--","8","--","--","--","--","--","00:32:07","00:56:46","--","--"
"Tennis V2","2026-05-15 08:57:57","false","Tennis","0,40","313","01:01:48","92","144","0,6","17","--","155:45","--","--","--","--","--","--","36,89","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:23","01:01:48","--","--"
"Cycling","2026-05-14 08:44:28","false","Vilnius Cycling","19,78","354","01:23:42","81","127","0,9","--","--","4:13","--","--","--","127","118","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:17:32","09:12:46","--","--"
"Tennis V2","2026-05-13 19:08:23","false","Tennis","0,60","588","01:11:19","117","155","2,2","25","--","119:02","--","--","--","--","--","--","34,12","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:26","01:11:19","--","--"
"Cycling","2026-05-13 10:08:32","false","Vilnius Cycling","7,08","193","00:24:29","106","135","1,2","--","--","3:27","--","--","--","55","51","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:22:35","07:17:03","--","--"
"Inline Skating","2026-05-17 11:59:45","false","Vilnius Inline Skating","4,59","140","00:20:12","102","186","0,6","--","--","4:24","--","--","--","17","16","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:20:12","00:20:12","--","--"
"Cycling","2026-05-16 11:57:57","false","Vilnius Cycling","1,87","62","00:09:54","96","184","0,2","--","--","5:17","--","--","--","3","28","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:05:03","00:09:54","--","--"
"Indoor Running","2026-05-16 10:00:30","false","Hyrox weekend track","10,87","1061","01:20:39","144","171","4,5","119","--","7:25","--","--","--","--","--","--","108,84","6,8","7,6","316","--","--","--","--","--","--","--","--","--","No","--","18","--","--","--","--","--","01:00:57","01:20:54","--","--"
"Cycling","2026-05-16 09:48:13","false","Vilnius Cycling","1,55","63","00:06:28","112","134","0,7","--","--","4:09","--","--","--","36","4","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:06:23","00:07:52","--","--"
"Running","2026-05-12 21:33:50","false","Vilnius Running","5,81","411","00:33:08","129","139","2,5","175","--","5:42","--","--","--","22","19","--","101,07","6,5","6,8","285","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:33:08","00:33:08","--","--"
"Running","2026-05-11 17:50:11","false","Z4 8km","8,75","615","00:38:38","160","173","4,2","183","--","4:24","--","--","--","39","41","--","--","--","--","--","--","--","--","--","--","--","--","No","--","2","--","--","--","--","--","00:38:38","00:38:38","--","--"
"Tennis V2","2026-05-11 08:57:44","false","Tennis","0,57","633","01:17:42","116","155","2,2","24","--","137:44","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:08:13","01:17:42","--","--"
"Running","2026-05-10 08:32:53","false","Z2 long","13,48","930","01:10:17","136","148","3,5","177","--","5:12","--","--","--","14","11","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:10:16","01:10:17","--","--"
"Cycling","2026-05-09 14:57:17","false","Palanga Cycling","17,13","276","01:04:42","84","124","0,4","--","--","3:46","--","--","--","44","34","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","01:04:17","01:36:15","--","--"
"Tennis V2","2026-05-08 13:53:36","false","Tennis","1,07","937","02:05:51","117","173","2,6","24","--","118:12","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","2","--","--","--","--","--","00:15:08","02:05:51","--","--"
"Tennis V2","2026-05-07 13:46:18","false","Tennis","0,24","696","01:11:40","126","185","2,8","12","--","297:37","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","No","--","1","--","--","--","--","--","00:04:01","01:11:40","--","--"
Running,2026-04-28 19:31:20,false,"Z2-3","9,33","645","00:47:42","140","154","3,2","182","187","5:07","4:17","48","42","1,07","5,8","6,4","269","50,6% L / 49,4% R","5:07","334","0,0","329","460","8.630","--","--","-11","No","00:47:42","1","29","25","40","--","--","00:47:41","00:47:42","84","112"
Cycling,2026-04-28 11:05:00,false,"Vilnius Cycling","6,72","194","00:24:02","106","133","0,9","--","--","16,8","38,4","52","52","--","--","--","--","--","--","--","0,0","--","--","--","--","--","-2","No","00:24:02","1","--","--","--","--","--","00:23:45","00:24:02","84","112"
Other,2026-04-27 20:16:10,false,"Sauna","0,00","63","00:20:30","75","111","0,1","--","--","--","--","--","--","--","--","--","--","--","--","--","0,0","--","--","--","--","--","-2","No","00:20:30","1","--","--","--","--","--","00:20:30","00:20:30","--","--"
Indoor Running,2026-04-27 19:00:35,false,"Hyrox group ","2,84","546","01:02:13","121","169","2,8","62","246","21:54","2:59","--","--","0,72","12,1","9,8","441","52,6% L / 47,4% R","--","218","0,0","93","1.249","3.448","--","--","-8","No","00:00:19,6","23","30","13","44","--","--","00:33:39","01:02:41","--","--"
Other,2026-04-26 13:44:35,false,"Massage","0,00","--","00:50:00","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","--","0,0","--","--","--","--","--","--","No","00:50:00","1","--","--","--","0","0","--:--:--","00:50:00","--","--"
Other,2026-04-26 10:36:09,false,"Vilnius Sauna","0,26","90","00:12:27","102","141","0,7","4","143","1,3","7,7","14","11","5,06","--","--","--","--","--","--","0,0","--","--","132","--","--","-1","No","00:12:27","1","--","--","--","--","--","00:04:41","00:12:27","137","149"
Strength Training,2026-04-26 10:20:26,false,"100 wall balls","0,00","51","00:03:42,5","147","169","1,3","--","--","--","--","--","--","--","--","--","--","--","--","--","0,0","--","--","--","100","1","-1","No","00:03:42,5","1","33","20","42","--","--","00:03:42,5","00:03:42,5","--","--"
Treadmill Running,2026-04-26 09:27:13,false,"Tempo 40min 4:30","10,50","702","00:51:56","146","161","3,7","185","192","4:57","4:12","--","--","1,13","5,4","6,3","271","50,2% L / 49,8% R","--","344","0,0","336","394","9.522","--","--","-13","No","00:03:23,0","3","33","26","41","--","--","00:51:55","00:51:56","--","--"
Cycling,2026-04-25 14:21:25,false,"Vilnius Cycling","12,42","264","00:58:36","85","136","0,6","--","--","12,7","26,7","103","103","--","--","--","--","--","--","--","0,0","--","--","--","--","--","-5","No","00:58:36","1","--","--","--","--","--","00:55:20","01:27:58","93","149"
Tennis,2026-04-25 11:00:39,false,"Tennis","0,33","430","01:05:07","107","150","1,4","21","187","0,3","9,3","--","--","0,24","--","--","--","--","--","--","0,0","--","--","3.160","--","--","-8","No","01:05:07","1","25","16","35","--","--","00:05:36","01:05:07","--","--"
Indoor Running,2026-04-24 16:59:52,false,"Hyrox group ","2,70","502","00:52:37","125","165","2,8","70","250","19:31","2:42","--","--","0,69","7,6","5,1","403","51,8% L / 48,2% R","--","177","0,0","68","737","3.336","--","--","-7","No","00:02:09,8","7","30","12","47","--","--","00:33:21","00:52:37","--","--"
Tennis,2026-04-23 07:57:25,false,"Tennis","0,53","527","01:34:14","98","145","0,9","22","240","0,3","16,4","--","--","0,26","--","--","--","--","--","--","0,0","--","--","4.978","--","--","-10","No","01:34:14","1","23","12","33","--","--","00:08:22","01:34:14","--","--"
Indoor Running,2026-04-22 17:51:09,false,"Indoor Running","1,50","118","00:09:33,0","140","177","2,1","162","216","6:22","3:25","--","--","0,96","5,8","5,7","296","50,0% L / 50,0% R","--","308","0,0","245","485","1.512","--","--","-1","No","00:09:33,0","1","36","25","46","--","--","00:09:29","00:09:33,0","--","--"
Indoor Running,2026-04-22 17:00:52,false,"Circle training","1,53","371","00:49:03","109","168","2,5","40","255","31:59","2:44","--","--","0,75","6,2","4,3","476","50,5% L / 49,5% R","--","184","0,0","42","522","1.672","--","--","-7","No","00:02:28,0","7","26","14","42","--","--","00:15:20","00:49:03","--","--"
Cycling,2026-04-22 08:36:22,false,"Vilnius Cycling","6,81","187","00:24:23","104","131","0,9","--","--","16,8","41,7","59","54","--","--","--","--","--","--","--","0,0","--","--","--","--","--","-24","No","00:24:23","1","--","--","--","--","--","00:23:00","06:45:56","99","148"
Strength Training,2026-04-21 18:47:05,false,"Strength","0,00","261","00:36:51","107","150","1,7","--","--","--","--","--","--","--","--","--","--","--","--","--","0,0","--","--","--","--","4","-3","No","00:36:51","1","--","--","--","--","--","00:28:25","00:36:51","--","--"
Tennis,2026-04-21 08:37:56,false,"Tennis","0,75","588","01:22:09","113","152","2,0","30","200","0,5","9,6","--","--","0,30","--","--","--","--","--","--","0,0","--","--","5.160","--","--","-15","No","01:22:09","1","27","15","36","--","--","00:12:05","01:22:09","--","--"
Trail Running,2026-04-19 09:05:48,false,"VLN - 100km","9,18","713","01:05:10","127","160","2,6","169","249","7:06","3:34","292","279","0,83","7,8","6,5","306","49,8% L / 50,3% R","6:16","292","0,0","272","460","10.844","--","--","-15","No","00:01:17,0","10","31","13","39","--","--","01:04:33","01:09:55","91","186"
Cycling,2026-04-19 10:32:08,false,"VLN - 100km","36,86","1.133","02:30:03","118","155","2,6","--","--","14,7","45,5","662","717","--","--","--","--","--","--","--","0,0","--","--","--","--","--","-17","No","02:30:03","1","26","14","36","--","--","02:24:40","02:39:09","100","182"
Cycling,2026-04-18 12:38:04,false,"VLN - 100km","36,61","1.339","03:41:36","104","155","2,2","--","--","9,9","38,2","782","983","--","--","--","--","--","--","--","0,0","--","--","--","--","--","-9","No","03:41:36","1","24","12","37","--","--","03:15:32","04:52:45","81","221"
"Indoor Running","2026-04-29 17:51:40","false","Hyrox group +100WB","2,29","536","00:57:54","118","173","2,8","54","226","25:17","3:17","--","--","0,64","15,2","9,8","440","50,9% L / 49,1% R","--","191","0,0","78","874","2.798","-7","--","No","00:00:08,9","4","--","28","12","42","00:28:21","01:01:44","--","--"
"Other","2026-04-29 12:09:52","false","Sauna","0,00","57","00:14:24","80","103","0,1","0","115","--","--","--","--","0,00","--","--","--","--","--","--","0,0","--","--","24","-2","29,0","No","00:14:24","1","43,0","--","--","--","00:00:00","00:14:24","--","--"
"Tennis","2026-04-29 10:24:46","false","Tennis","0,76","601","01:32:42","107","151","1,9","25","233","0,5","12,2","--","--","0,33","--","--","--","--","--","--","0,0","--","--","5.602","-13","--","No","01:32:42","1","--","25","13","35","00:11:06","01:32:42","--","--"
"Cycling","2026-04-30 09:06:35","false","Vilnius Cycling","7,00","208","00:26:25","105","128","1,0","--","--","15,9","34,3","61","57","--","--","--","--","--","--","--","0,0","--","--","--","-25","--","No","00:26:25","1","--","--","--","--","00:24:10","07:48:31","100","148"
"Inline Skating","2026-05-01 17:48:05","false","Vilnius Inline Skating","10,06","281","00:53:18","94","153","0,4","--","--","11,3","26,3","42","43","--","--","--","--","--","--","--","0,0","--","--","1.896","-3","--","No","00:53:18","1","--","--","--","--","00:51:08","01:08:26","91","115"
"Cycling","2026-05-01 12:46:07","false","Vilnius Cycling","1,70","50","00:06:38,0","102","127","0,3","--","--","15,3","27,2","20","9","--","--","--","--","--","--","--","0,0","--","--","--","-1","--","No","00:06:38,0","1","--","23","17","29","00:05:41","00:06:38,0","90","110"
"Tennis","2026-05-01 11:06:39","false","Tennis","0,84","636","01:27:44","107","148","2,0","23","244","0,6","13,5","--","--","0,42","--","--","--","--","--","--","0,0","--","--","4.554","-12","--","No","01:27:44","1","--","25","11","35","00:09:43","01:27:44","--","--"
"Cycling","2026-05-01 10:47:01","false","Vilnius Cycling","1,66","45","00:05:15,9","108","125","0,3","--","--","18,9","41,5","14","23","--","--","--","--","--","--","--","0,0","--","--","--","-1","--","No","00:05:15,9","1","--","23","14","33","00:04:50","00:05:15,9","90","111"
"Tennis","2026-05-04 11:52:28","false","Tennis","0,55","637","01:27:46","111","169","2,5","17","230","0,4","11,0","--","--","0,36","--","--","--","--","--","--","0,0","--","--","3.992","-13","--","No","01:27:46","1","--","--","--","--","00:07:12","01:27:46","--","--"
"Indoor Running","2026-05-05 18:50:28","false","Hyrox group","2,97","439","01:02:47","103","169","2,0","50","250","21:07","4:42","--","--","1,05","7,9","8,1","257","--","--","223","0,0","79","374","3.768","-5","--","No","00:01:25,5","5","--","--","--","--","00:17:51","01:02:47","--","--"
"Inline Skating","2026-05-05 17:41:05","false","Klaipeda Inline Skating","7,17","308","00:41:40","93","135","0,4","--","--","10,3","25,2","19","17","--","--","--","--","--","--","--","0,0","--","--","1.660","--","--","No","00:41:40","1","--","--","--","--","00:36:06","00:42:46","5","17"
"Tennis","2026-05-05 08:03:05","false","Tennis","0,43","699","01:19:30","122","162","2,4","17","231","0,3","11,0","--","--","0,32","--","--","--","--","--","--","0,0","--","--","4.568","-15","--","No","01:19:30","1","--","--","--","--","00:05:35","01:19:30","--","--"
"Other","2026-05-06 19:11:17","false","Sauna","0,00","45","00:18:54","66","128","0,1","1","141","--","--","--","--","0,00","--","--","--","--","--","--","0,0","--","--","122","-1","27,0","No","00:18:54","1","38,0","--","--","--","00:00:00","00:18:54","--","--"
"Tennis","2026-05-06 17:33:00","false","Padel","0,48","486","01:26:44","97","170","1,3","20","200","0,3","9,9","--","--","0,28","--","--","--","--","--","--","0,0","--","--","3.872","-6","--","No","01:26:44","1","--","--","--","--","00:08:16","01:26:44","--","--"
"Inline Skating","2026-05-06 12:49:35","false","Palanga Inline Skating","4,80","201","00:33:49","94","139","1,0","--","--","8,5","23,6","10","11","--","--","--","--","--","--","--","0,0","--","--","1.160","-2","--","No","00:00:00,2","5","--","--","--","--","00:27:51","01:48:19","2","9"
"Tennis","2026-05-06 07:58:40","false","Tennis","0,25","476","01:02:29","111","158","2,1","15","222","0,2","12,2","--","--","0,26","--","--","--","--","--","--","0,0","--","--","3.152","-11","--","No","01:02:29","1","--","--","--","--","00:03:52","01:02:29","--","--"`;

const TODAY = "2026-12-05";
// LAST_RUN: when update.py last attempted a sync (any outcome). LAST_DATA: when fresh Garmin data was last ingested. Both ISO UTC, written by update.py.
const LAST_RUN  = "2026-12-05T09:07:00Z";
const LAST_DATA = "2026-12-05T09:07:00Z";

// LAST_MFP: when mfp.py last fetched MyFitnessPal successfully ("" = never connected).
const LAST_MFP  = "2026-12-05T09:07:00Z";

// Column layout that update.py's fetch_activities() actually writes: 44 fields.
// The header row embedded in CSV_DATA is the older 42-column Garmin export
// layout, so mapping bot-written rows through it shifts every running-dynamics
// column by two — that is what used to surface as "GCT 109ms" (really the
// stride length) and "vertical ratio 53%" (really the elevation loss).
// Rows are therefore mapped by field count: 44 → this layout, anything else →
// the embedded header, which still describes the older hand-imported rows.
// Positions update.py leaves as "--" are named _spare so nothing reads them.
const COLS_BOT = [
  "Activity Type","Date","Favorite","Title","Distance","Calories","Time",
  "Avg HR","Max HR","Aerobic TE","Avg Run Cadence","Max Run Cadence",
  "Avg Speed","Max Speed","Exercise Load","HR Source","Total Ascent","Total Descent",
  "_spare18","Avg Stride Length","Avg Vertical Ratio","Avg Vertical Oscillation",
  "Avg Ground Contact Time","_spare23","_spare24","_spare25","_spare26",
  "_spare27","_spare28","_spare29","_spare30","Body Battery Drain",
  "Decompression","Best Lap Time","Number of Laps","_spare35","_spare36",
  "_spare37","_spare38","_spare39","Moving Time","Elapsed Time",
  "Min Elevation","Max Elevation",
];

function splitCsvLine(line) {
  const vals = []; let cur = "", inQ = false;
  for (const ch of line) {
    if (ch === '"') inQ = !inQ;
    else if (ch === ',' && !inQ) { vals.push(cur.trim()); cur = ""; }
    else cur += ch;
  }
  vals.push(cur.trim().replace(/\r/g,""));
  return vals.map(v => v.replace(/"/g,"").trim());
}

function parseCSV(raw) {
  const lines = raw.trim().split("\n");
  const headers = splitCsvLine(lines[0]).map(h => h.replace(/\r/g,""));
  return lines.slice(1).map(line => {
    const vals = splitCsvLine(line);
    const cols = vals.length === COLS_BOT.length ? COLS_BOT : headers;
    const obj = {};
    cols.forEach((h, i) => obj[h] = vals[i] || "");
    return obj;
  });
}

function parseNum(v) {
  if (!v || v === "--") return null;
  return parseFloat(v.replace(/\./g,"").replace(",",".")) || null;
}

function parseDuration(v) {
  if (!v || v === "--" || v === "--:--:--") return 0;
  const p = v.replace(",",".").split(":");
  if (p.length === 3) return +p[0]*3600 + +p[1]*60 + parseFloat(p[2]);
  if (p.length === 2) return +p[0]*60 + +p[1];
  return 0;
}

function fmtDur(s) {
  const h = Math.floor(s/3600), m = Math.floor((s%3600)/60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function fmtMMSS(s) {
  const m = Math.floor(s / 60);
  const sec = Math.round(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function dateOf(a) { return (a.Date || "").split(" ")[0]; }
function daysAgo(d) { return Math.floor((new Date(TODAY) - new Date(d)) / 86400000); }

const isHyrox = a => {
  const t = (a.Title || "").toLowerCase(), ty = (a["Activity Type"] || "").toLowerCase();
  return t.includes("hyrox") || t.includes("circle") || (ty === "indoor running" && parseNum(a.Distance) > 0);
};
const isRun = a => !!(a["Activity Type"] || "").toLowerCase().match(/running|trail/);
// Garmin files it as "Tennis V2" (80 rows since Oct 2026) as well as plain "Tennis"; an exact
// match meant played tennis never ticked off its planned line and counted as unplanned load.
const isTennis = a => (a["Activity Type"] || "").toLowerCase().startsWith("tennis");
const isStrength = a => (a["Activity Type"] || "").toLowerCase() === "strength training";
const isRecovery = a => { const t = (a.Title || "").toLowerCase(); return t.includes("sauna") || t.includes("massage"); };

const COLORS = { run:"#fb923c", hyrox:"#a78bfa", tennis:"#38bdf8", strength:"#34d399", cycling:"#fbbf24", recovery:"#f472b6", other:"#94a3b8" };

function getColor(a) {
  if (isRecovery(a)) return COLORS.recovery;
  if (isHyrox(a)) return COLORS.hyrox;
  if (isRun(a)) return COLORS.run;
  if (isTennis(a)) return COLORS.tennis;
  if (isStrength(a)) return COLORS.strength;
  return COLORS.other;
}

function getEmoji(a) {
  if (isRecovery(a)) return "🛁";
  if (isHyrox(a)) return "🦘";
  if (isRun(a)) return "🏃";
  if (isTennis(a)) return "🎾";
  if (isStrength(a)) return "💪";
  return "⚡";
}

function calcTRIMP(avgHR, durMin) {
  if (!avgHR || durMin <= 0) return 0;
  const r = (avgHR - 50) / 140;
  if (r <= 0) return 0;
  return durMin * r * 0.64 * Math.exp(1.92 * r);
}

// Convert km/h speed string to pace string (min:sec/km)
function speedToPace(speedStr) {
  if (!speedStr || speedStr === "--") return null;
  // speedStr might be "4:57" already (Garmin treadmill format) or "12.7" km/h
  if (speedStr.includes(":")) return speedStr + "/km"; // already pace
  const kmh = parseFloat(speedStr.replace(",", "."));
  if (!kmh || kmh <= 0) return null;
  const secPerKm = 3600 / kmh;
  const mins = Math.floor(secPerKm / 60);
  const secs = Math.round(secPerKm % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}/km`;
}

/* Load per activity. Garmin's Exercise Load (EPOC-based, computed beat by beat
   against his own physiology profile) where the row carries it; TRIMP from the
   average HR otherwise — older rows, and anything Garmin scored nothing.

   Garmin's units are not TRIMP's, and every threshold in this file (the week
   governor's ceilings, HARD_TRIMP, the FUEL slopes) is in TRIMP. So Exercise
   Load is converted with one factor: total TRIMP ÷ total Exercise Load over the
   last 90 days of activities that have both. Weekly totals keep their meaning
   on average; how load is shared between sessions becomes Garmin's — intervals
   score their real cost, long easy hours score less. `_trimp` therefore means
   "TRIMP-equivalent load" everywhere below, and `_trimpHr` keeps the old figure. */
const LOAD_FIT_DAYS = 90, LOAD_FIT_MIN = 10;

function analyze(raw) {
  const base = [...raw].sort((a,b) => new Date(b.Date) - new Date(a.Date)).map(a => {
    const dur = parseDuration(a.Time), avgHR = parseNum(a["Avg HR"]), dist = parseNum(a.Distance);
    const d = daysAgo(dateOf(a)), load = parseNum(a["Exercise Load"]);
    return { ...a, _dur:dur, _avgHR:avgHR, _dist:dist, _days:d, _date:dateOf(a),
             _load: load > 0 ? load : null, _trimpHr: calcTRIMP(avgHR, dur/60) };
  });
  const pairs = base.filter(a => a._load && a._trimpHr > 5 && a._days >= 0 && a._days <= LOAD_FIT_DAYS);
  const loadK = pairs.length >= LOAD_FIT_MIN
    ? pairs.reduce((s, a) => s + a._trimpHr, 0) / pairs.reduce((s, a) => s + a._load, 0)
    : null;
  // Sanity clamp: Garmin's converted load may sit at most 2× above or 2× below
  // the average-HR estimate for the same session. Real interval effects (+30–60%)
  // pass; wrist-HR artefacts do not — an 86-min tennis at avg HR 103 with a 181
  // spike scored 175 (102 converted vs 43), a 2-h hit at 97 scored 15.
  const LOAD_CLAMP = 2;
  const enriched = base.map(a => {
    // Sauna and massage keep the HR-based score: EPOC reads heat-raised HR as oxygen
    // use and scored saunas at 4–7× it. Their recovery cost shows up in HRV instead.
    if (!(a._load && loadK) || isRecovery(a)) return { ...a, _trimp: a._trimpHr, _loadSource: "hr" };
    // With the chest strap on (HR Source "strap", recorded by Garmin per activity)
    // Garmin's load is trusted outright; the clamp is for wrist-HR sessions.
    const g = a._load * loadK, hr = a._trimpHr;
    const t = a["HR Source"] === "strap" || !(hr > 0) ? g
      : Math.min(hr * LOAD_CLAMP, Math.max(hr / LOAD_CLAMP, g));
    return { ...a, _trimp: t, _loadSource: t === g ? "garmin" : "garmin-clamped" };
  });

  // Proper exponential moving average ATL/CTL
  // ATL: 7-day time constant, CTL: 42-day time constant
  const K_ATL = 1 - Math.exp(-1/7);
  const K_CTL = 1 - Math.exp(-1/42);

  // Group TRIMP by date
  const dailyTrimp = {};
  enriched.forEach(a => {
    dailyTrimp[a._date] = (dailyTrimp[a._date] || 0) + a._trimp;
  });

  // Walk forward from 42 days ago to build proper EMA
  let atl = 0, ctl = 0;
  const todayD = new Date(TODAY);
  for (let i = 42; i >= 0; i--) {
    const d = new Date(todayD); d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0,10);
    const trimp = dailyTrimp[ds] || 0;
    atl = atl * (1 - K_ATL) + trimp * K_ATL;
    ctl = ctl * (1 - K_CTL) + trimp * K_CTL;
  }
  const tsb = ctl - atl;

  const yesterday = enriched.filter(a => a._days === 1);
  const hardSessions = enriched.filter(a => a._avgHR > 140 && a._days >= 1);
  const daysSinceHard = hardSessions.length > 0 ? hardSessions[0]._days : 99;
  const weeklyKm = enriched.filter(a => (isRun(a) || isHyrox(a)) && a._days >= 1 && a._days <= 7).reduce((s,a) => s + (a._dist||0), 0);

  // Weekly TRIMP for the last 8 calendar weeks, Monday to Sunday — the same
  // weeks SCHEDULE and TAPER_PLAN are written in — with the current week last,
  // partial. ISO bounds let the LOAD tab match each week against TAPER_PLAN.
  // Dates are handled in UTC throughout: TODAY parses as UTC midnight, so
  // local-time setters would shift a day either side of midnight.
  const isoOf = (d) => d.toISOString().slice(0, 10);
  const fmtShort = (d) => `${MON[d.getUTCMonth()]} ${d.getUTCDate()}`;
  const thisMonday = new Date(TODAY);
  thisMonday.setUTCDate(thisMonday.getUTCDate() - ((thisMonday.getUTCDay() + 6) % 7));
  const weeklyTrimp = [];
  for (let w = 7; w >= 0; w--) {
    const weekStart = new Date(thisMonday); weekStart.setUTCDate(weekStart.getUTCDate() - w * 7);
    const weekEnd = new Date(weekStart); weekEnd.setUTCDate(weekEnd.getUTCDate() + 6);
    const weekStartISO = isoOf(weekStart), weekEndISO = isoOf(weekEnd);
    const trimp = enriched.filter(a => a._date >= weekStartISO && a._date <= weekEndISO).reduce((s,a) => s + a._trimp, 0);
    const wLabel = weekStart.getUTCMonth() === weekEnd.getUTCMonth()
      ? `${fmtShort(weekStart)}–${weekEnd.getUTCDate()}`
      : `${fmtShort(weekStart)}–${fmtShort(weekEnd)}`;
    weeklyTrimp.push({ label: wLabel, trimp: Math.round(trimp), weekStartISO, weekEndISO });
  }

  // HR Zone distribution (last 4 weeks) using CPET bike zones +10 for running
  // Zones: A <125, B 125-142, C 142-156, D 156-177, E >177 (running: +10 to bike zones)
  const zoneMinutes = { A:0, B:0, C:0, D:0, E:0 };
  enriched.filter(a => a._days >= 1 && a._days <= 28 && a._avgHR > 0 && a._dur > 0).forEach(a => {
    const hr = a._avgHR, dur = a._dur / 60;
    // Use rough zone assignment from avg HR (simplified — assumes avg represents session)
    if (hr > 177)      zoneMinutes.E += dur;
    else if (hr > 156) zoneMinutes.D += dur;
    else if (hr > 142) zoneMinutes.C += dur;
    else if (hr > 125) zoneMinutes.B += dur;
    else               zoneMinutes.A += dur;
  });
  const totalZoneMin = Object.values(zoneMinutes).reduce((s,v) => s+v, 0);

  // Hyrox simulation sessions (indoor running, >45min, HR avg >110)
  // Any Hyrox session carrying official results IS a race, whatever Garmin
  // titled it — the title heuristic alone missed Athens, whose activity name
  // was "HYROX ATHENS - Target 1:10:00" and matched none of these strings.
  const officialRaceDates = new Set(
    Object.values(HYROX_DATA).filter(s => s.official).map(s => s.date));
  const hyroxSims = enriched.filter(a => {
    const t = (a.Title || "").toLowerCase();
    if (t.includes("hyrox") && officialRaceDates.has(a._date)) return true;
    return t.includes("hyrox sim") || t.includes("hyrox race") || t.includes("hyrox simulation");
  }).slice(0, 6).reverse();

  // Running pace trend (Z2/Z3 runs: avg HR 120-155, dist > 4km)
  const paceTrend = enriched.filter(a =>
    isRun(a) && a._avgHR >= 120 && a._avgHR <= 160 && (a._dist||0) > 3
  ).slice(0, 8).reverse().map(a => {
    const speed = parseNum(a["Avg Speed"]);
    const paceStr = a["Avg Pace"] || a["Avg Speed"];
    let paceSec = null;
    if (paceStr && paceStr.includes(":")) {
      const parts = paceStr.split(":");
      paceSec = +parts[0]*60 + +parts[1];
    } else if (speed && speed > 0) {
      paceSec = 3600 / speed;
    }
    return { date: a._date, paceSec, hr: a._avgHR, title: a.Title, dist: a._dist };
  }).filter(p => p.paceSec);

  // Readiness history (last 30 days from HEALTH_DATA)
  const readinessHistory = HEALTH_DATA.daily.slice(-30).map(d => {
    const trimp = dailyTrimp[d.date] || 0;
    return { date: d.date, hrv: d.hrv, trimp };
  });

  // ATL history for overlay (last 42 days)
  const atlHistory = [];
  for (let i = 41; i >= 0; i--) {
    const d = new Date(TODAY); d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0,10);
    atlHistory.push({ date: ds, atl: 0 }); // placeholder, filled below
  }
  let atlR = 0, ctlR = 0;
  atlHistory.forEach((pt, idx) => {
    const trimp = dailyTrimp[pt.date] || 0;
    atlR = atlR * (1 - K_ATL) + trimp * K_ATL;
    ctlR = ctlR * (1 - K_CTL) + trimp * K_CTL;
    atlHistory[idx].atl = atlR;
    atlHistory[idx].ctl = ctlR;
  });

  return { enriched, loadK, loadPairs: pairs.length, atl, ctl, tsb, yesterday, daysSinceHard, weeklyKm,
           weeklyTrimp, zoneMinutes, totalZoneMin, hyroxSims, paceTrend,
           readinessHistory, atlHistory };
}

function readiness(tsb, dsh, hrv, hrvBaseline) {
  // Load component: map TSB [-40, +20] → [1, 10]
  const tsbScore = Math.max(1, Math.min(10, (tsb + 40) / 60 * 9 + 1));

  // HRV component: ratio vs weekly baseline
  const hrvRatio = (hrv && hrvBaseline) ? hrv / hrvBaseline : 1.0;
  const hrvScore = hrvRatio > 1.15 ? 9 : hrvRatio > 0.95 ? 7 : hrvRatio > 0.85 ? 5 : 3;

  // Blend: 40% load, 60% HRV (physiology is ground truth)
  const blended = Math.round(0.4 * tsbScore + 0.6 * hrvScore);
  return Math.min(10, Math.max(1, blended));
}

// The race that owns the countdown. Once `result` is filled in, every view
// that used to look forward to it flips to looking back at it — see RaceView.
// Set `hyroxId` to the HYROX_DATA key so the result panel can read the splits
// rather than repeat them.
const ATHENS = {
  name:"HYROX ATHENS", dateISO:"2026-09-05", label:"SEP 5", target:"1:10:00",
  venue:"Metropolitan Expo", hyroxId:"24244349642",
  result:"1:09:23", resultSec:4163,
};
const RIGA = { name:"HYROX RIGA", dateISO:"2026-05-30", label:"MAY 30",
  result:"1:14:56", resultSec:4496, hyroxId:"23064789093" };

// Copenhagen runs Thu 25 – Sun 28 Mar 2027; he races Saturday, as in Riga and
// Athens. `blockStart` is where the countdown bar starts measuring from — the
// first week of the Copenhagen build, not the first entry in TAPER_PLAN, which
// still holds the Athens block as history.
const RACE = {
  name:"HYROX COPENHAGEN", dateISO:"2027-03-27", label:"MAR 27", target:"1:05:00",
  venue:"Bella Center", blockStart:"2026-09-14",
};
// The race the Copenhagen plan is built to beat.
const PREV_RACE = ATHENS;

// Single source of truth for weekly TRIMP targets through race day.
// Used by both the LOAD tab's weekly bars AND the roadmap — replaces the old
// hardcoded May-30-Riga-date target logic that made every current bar read hi=0.
const TAPER_PLAN = [
  { start:"2026-07-27", end:"2026-08-02", theme:"Specificity",  lo:400, hi:460, note:"Rebuild Hyrox specificity · erg baselines" },
  { start:"2026-08-03", end:"2026-08-09", theme:"Erg Engine",   lo:440, hi:500, note:"Ski/row volume · compromised running" },
  { start:"2026-08-10", end:"2026-08-16", theme:"Full Sim #1",  lo:420, hi:480, note:"Sim at 1:12–1:13 · log all splits" },
  { start:"2026-08-17", end:"2026-08-23", theme:"Peak Load",    lo:470, hi:540, note:"Highest week · heat acclimation starts" },
  { start:"2026-08-24", end:"2026-08-30", theme:"Sharpen",      lo:300, hi:360, note:"Half sim at exact Athens splits" },
  { start:"2026-08-31", end:"2026-09-05", theme:"Race Week 🏁", lo:100, hi:200, note:"Cut 40% · activate only · TSB +10→+20" },
  { start:"2026-09-06", end:"2026-09-13", theme:"Decompress",    lo: 80, hi:200, note:"Post-Athens · walk, swim, easy tennis · no erg, no sled" },
  { start:"2026-09-14", end:"2026-09-27", theme:"Aerobic Reset", lo:280, hi:400, note:"Rebuild base · Z2 volume · strength back in, specificity later" },
  // ── Copenhagen block · sub-65 ──
  { start:"2026-09-28", end:"2026-11-08", theme:"Base I · Aerobic",    lo:400, hi:560, note:"Six weeks of aerobic base, 400–560 a week. The band is TOTAL load and court time is most of it: week 7 closed at 407 measured against 403 written, with tennis supplying 244 of it and running 49 minutes. The week asks for three sessions and nothing else — Tuesday’s erg behind the court with the lifting in the same trip, Thursday’s hard run in whatever shape you like, Saturday’s long run — and everything else in the week is yours."},
  { start:"2026-11-09", end:"2026-12-20", theme:"Base II · Threshold", lo:440, hi:580, note:"Threshold reps are 4×2km at 14.3kmh — the pace that held twice, so the rep count climbs instead of the speed. The week’s two targets are the threshold run and a ski held to its split off running legs — everything else is yours." },
  { start:"2026-12-21", end:"2027-01-03", theme:"Holiday Deload",      lo:200, hi:300, note:"Planned, not accidental · absorb the base" },
  { start:"2027-01-04", end:"2027-02-14", theme:"Specificity Build",   lo:440, hi:520, note:"Compromised running · Full Sim #1 on Sat 30 Jan" },
  { start:"2027-02-15", end:"2027-02-21", theme:"Specificity",         lo:400, hi:460, note:"Race block wk −6 · reset erg benchmarks" },
  { start:"2027-02-22", end:"2027-02-28", theme:"Erg Engine",          lo:440, hi:500, note:"Race block wk −5 · ski and row, all compromised" },
  { start:"2027-03-01", end:"2027-03-07", theme:"Full Sim #2",         lo:420, hi:480, note:"Race block wk −4 · sub-1:06:15 says sub-65 is on" },
  { start:"2027-03-08", end:"2027-03-14", theme:"Peak Load",           lo:470, hi:540, note:"Race block wk −3 · highest week · no heat block needed" },
  { start:"2027-03-15", end:"2027-03-21", theme:"Sharpen",             lo:300, hi:360, note:"Race block wk −2 · half sim at exact target splits" },
  { start:"2027-03-22", end:"2027-03-27", theme:"Race Week 🏁",        lo:100, hi:200, note:"Cut 40% · activate only · TSB +10→+20" },
];

// Look up the target band for a week given its [startISO, endISO] range.
// Falls back to a generic base-phase target before the taper plan starts,
// and to a rest target after race day.
function getWeekTarget(startISO, endISO) {
  const hit = TAPER_PLAN.find(b => startISO <= b.end && endISO >= b.start);
  if (hit) return hit;
  if (endISO < TAPER_PLAN[0].start) return { theme:"Build phase", lo:350, hi:480, note:"Aerobic base + strength" };
  return { theme:"Post-race", lo:0, hi:0, note:"Recovery" };
}

/* Week 1 is the Monday-to-Sunday block that starts the road to Copenhagen —
   the post-Athens decompress. The Athens build (Jul 27 – Sep 5) was dropped
   once it was raced; its splits live in HYROX_DATA and its plan-vs-actual in
   the RACE → ATHENS panel, which is where that history is actually useful.
   No week here carries a `race` session yet, so PlanBoard's raceIdx is -1 and
   no chip is flagged 🏁 until Copenhagen week is written. */
const SCHEDULE = [
  { week:1, label:"Sep 6–13", theme:"Decompress", days:[
    { date:"2026-09-06", dow:"SUN", label:"Sep 6", sessions:[{type:"rest",text:"Full rest · walk only · eat and sleep"}] },
    { date:"2026-09-07", dow:"MON", label:"Sep 7", sessions:[{type:"rest",text:"Rest · 30min easy walk · no training"}] },
    { date:"2026-09-08", dow:"TUE", label:"Sep 8", sessions:[{type:"plan",text:"20–30min very easy jog OR swim · Z1 only, purely to move blood"}] },
    { date:"2026-09-09", dow:"WED", label:"Sep 9", sessions:[{type:"tennis",text:"Tennis 🎾 · social, no sparring"}] },
    { date:"2026-09-10", dow:"THU", label:"Sep 10", sessions:[{type:"rest",text:"Rest · 🔥 sauna 20min · mobility 15min"}] },
    { date:"2026-09-11", dow:"FRI", label:"Sep 11", sessions:[{type:"plan",text:"35min Z2 jog · first real aerobic touch since the race"}] },
    { date:"2026-09-12", dow:"SAT", label:"Sep 12", sessions:[{type:"tennis",text:"Tennis 🎾"},{type:"plan",note:true,text:"Debrief: roxzone drills are the next block's headline — see RACE → what Athens says"}] },
    { date:"2026-09-13", dow:"SUN", label:"Sep 13", sessions:[{type:"rest",text:"Rest · family day"}] },
  ]},

  /* ── Copenhagen block · sub-65 ─────────────────────────────────────────
     TENNIS IS NOT PRESCRIBED HERE. He plays tournaments and sparring
     arranged with other people, usually confirmed only a few days ahead, so
     a fixed Tue-AM/Thu-PM slot was fiction — and a plan that prescribes a
     session he cannot commit to teaches him to ignore the plan.

     Tennis reaches the dashboard two ways instead. Retrospectively, the
     moment Garmin syncs it: adaptPlan() surfaces it as unplanned load, its
     TRIMP lands in the week budget, and the remaining sessions are trimmed
     to absorb it. Prospectively, once a calendar scan can read the fixtures
     and write them in as {type:"tennis",cal:true,...} — see PLAN_LOG.md.

     THE WEEK IS BUILT ON THE DAYS HE ACTUALLY TRAINS. Since 3 Aug he has
     trained Mon 8/8, Tue 7/8, Thu 7/8, Fri 7/8, Wed 6/8 — and SATURDAY 3/8,
     where two of the three were the Athens race and its half sim. Ordinary
     Saturdays (8/15/22 Aug, 12/19 Sep) are blank. The old shape put the long
     run and the 5km TT on Saturday, i.e. the week's biggest aerobic session
     and its only running benchmark on the one day he reliably does not train.
     So: Mon = gym (erg + strength), Tue = key run, Wed = circle + roxzone,
     Thu = compromised erg or easy Z2, Fri = LONG RUN or running benchmark,
     Sat = one Optional flex Z2 — the session that is meant to be droppable.

     ERG WORK IS NEVER A SESSION OF ITS OWN. He does ski — 1km inside the
     16 Aug strength session, and again inside the 29 Aug Hyrox session — but
     never once as a trip of its own: standalone ski went 0-for-3 on 23 Sep,
     24 Sep and 28 Sep, the last of those a completely blank day. (Both real
     ski sessions are titled "skierg", which adherence.py could not match until
     29 Sep, so every morning run before then read "zero in five months" and
     that was the instrument, not the athlete.) Ski therefore only ever appears
     bolted to something already on the calendar — and from 8 Oct that means the
     MONDAY gym trip or the WEDNESDAY gym trip, never the evening class. The class
     went 0-for-3 on its Wednesday prescriptions (23 Sep, 30 Sep, 7 Oct) and has
     not run on any day since 25 Sep, while the Wednesday-evening gym trip went
     2-for-2 and he writes it himself: 30 Sep erg then lifting, 7 Oct erg then
     lifting, both after a daytime match. On 7 Oct the plan's only ski instruction
     was a conditional note hanging off a class that did not run, so the erg that
     DID happen went to his top-11.4% station rather than his top-29.8% one.
     Nothing is asked of a Thursday that needs a gym — he has not
     entered one on a Thursday in eight weeks (indoor-or-gym 0/8).

     Nothing here depends on the Hyrox circle running: it landed Wed 16 Sep,
     SUN 20 Sep and FRI 25 Sep, so the roxzone circuit — the one thing the
     Athens post-mortem said was never trained — is written standalone.

     Tennis is still not prescribed; see PLAN_LOG.md 2026-09-25. If a match is
     confirmed for the next day, cut the LEG content rather than the session —
     key run becomes Z2 + strides, strength drops lunges and heavy sled.
     ──────────────────────────────────────────────────────────────────── */
  { week:2, label:"Sep 14–20", theme:"Aerobic Reset", days:[
    { date:"2026-09-14", dow:"MON", label:"Sep 14", sessions:[{type:"plan",text:"Z2 run 35min · easy, first structured week back"}] },
    { date:"2026-09-15", dow:"TUE", label:"Sep 15", sessions:[{type:"tennis",text:"Tennis 🎾 · morning"}] },
    { date:"2026-09-16", dow:"WED", label:"Sep 16", sessions:[{type:"hyrox",text:"Hyrox circle @ Gym+ · evening · first one back — take the aerobic option in every block, no maximal strength"}] },
    { date:"2026-09-17", dow:"THU", label:"Sep 17", sessions:[{type:"plan",text:"Z2 run 40min · morning"},{type:"tennis",text:"Tennis 🎾 · evening"}] },
    { date:"2026-09-18", dow:"FRI", label:"Sep 18", sessions:[{type:"plan",text:"Strength 45min · rebuild only — lat pulldown, split squats, core. No sled yet"}] },
    { date:"2026-09-19", dow:"SAT", label:"Sep 19", sessions:[{type:"plan",text:"Long run 60min · pure Z2, conversational the whole way"}] },
    { date:"2026-09-20", dow:"SUN", label:"Sep 20", sessions:[{type:"rest",text:"Tennis 🎾 or full rest — your call, but not both a match and a session"}] },
  ]},
  { week:3, label:"Sep 21–27", theme:"Aerobic Reset", days:[
    { date:"2026-09-21", dow:"MON", label:"Sep 21", sessions:[{type:"plan",text:"Z2 run 40min + 4×30s strides · legs only, no fatigue into Tuesday"}] },
    { date:"2026-09-22", dow:"TUE", label:"Sep 22", sessions:[{type:"tennis",text:"Tennis 🎾 · morning"},{type:"plan",text:"Optional: 25min easy spin or swim · evening"}] },
    { date:"2026-09-23", dow:"WED", label:"Sep 23", sessions:[{type:"hyrox",text:"Hyrox circle @ Gym+ · evening · pick SKI over row wherever the block offers a choice — it is your weakest station"}] },
    { date:"2026-09-24", dow:"THU", label:"Sep 24", sessions:[{type:"plan",text:"Ski 20min technique · morning · easy, legs stay for tennis"},{type:"tennis",text:"Tennis 🎾 · evening"}] },
    { date:"2026-09-25", dow:"FRI", label:"Sep 25", sessions:[{type:"plan",text:"Strength 45min · sled pull 6×25m light technique + lunges 3×50m + lat pulldown"}] },
    { date:"2026-09-26", dow:"SAT", label:"Sep 26", sessions:[{type:"plan",text:"Long run 70min Z2"}] },
    { date:"2026-09-27", dow:"SUN", label:"Sep 27", sessions:[{type:"rest",text:"Full rest · family day"}] },
  ]},
  { week:4, label:"Sep 28–Oct 4", theme:"Base I · Benchmarks", days:[
    { date:"2026-09-28", dow:"MON", label:"Sep 28", sessions:[{type:"plan",text:"GYM 45min · one trip, both benchmarks — ⏱ SKI 1000m TT GOES FIRST: 10min easy erg, then ski hard (expect ~3:54) · 10min easy · ⏱ ROW 1000m TT second, and read a slow row as the ski tax, not a decline · if HRV is more than ~15 below baseline this morning, do the ski TT only and drop the row · finish lat pulldown 4×10 + core, no legs · save it as \"Ski + row TT\""}] },
    { date:"2026-09-29", dow:"TUE", label:"Sep 29", sessions:[{type:"plan",text:"Z2 run 40min · evening"}] },
    { date:"2026-09-30", dow:"WED", label:"Sep 30", sessions:[{type:"plan",text:"⏱ SKI 1000m TT · post-tennis, and go anyway — ski is lats, triceps and trunk with a hip drive, the least leg-dependent thing you own, so tennis legs cost seconds, not the session · 10min easy erg, then 1000m hard · DO NOT chase 3:54: out at 1:56–1:58 per 500m and hold it. The fresh 3:54 of 28 Jul is precisely the number that did not transfer — it priced Athens at 4:08 and you raced 4:18 — so a split off tired legs is MORE useful for the October compromised targets, not less · save it as \"Ski 1000m TT\" with post-tennis in the description, so tomorrow does not read it as a decline"},{type:"plan",text:"Then upper pull 20–25min · lat pulldown 4×10 + sled pull 6×25m light technique + core · pulled forward from Thursday because you are already in the gym: zero leg cost, and ski (top 29.8%) plus sled pull (top 18.6%) are two of your three weakest elements sharing one prime mover · NO lunges, NO heavy push, nothing eccentric — protect Friday’s 5km"},{type:"hyrox",text:"Hyrox circle @ Gym+ · evening, whichever evening it runs · optional tonight after a 1h33 match — if you go, circle pace only, take the SKI option, and skip heavy sled push and lunges: those are the eccentric killers, and Friday’s 5km is the first running benchmark you have ever set, on your weakest block against the field (top 27.7%)"}] },
    { date:"2026-10-01", dow:"THU", label:"Oct 1", sessions:[{type:"plan",text:"Easy day · the UPPER-only gym work that lived here happened on Wednesday instead, because the tennis put you in the gym anyway, and it landed · 25min easy spin, a walk, or full rest — your call. Friday’s 5km is the week’s benchmark and it is worth arriving fresh for"}] },
    { date:"2026-10-02", dow:"FRI", label:"Oct 2", sessions:[{type:"plan",text:"⏱ 5km TT · 45min door to door: 10min easy, 5km honest, jog home · READ YESTERDAY FIRST: this day said easy, and you ran 8×1km at 4:01 — 10.87km in 52:12, avg 151, max 176, the biggest single session of the week at 96 TRIMP. So the TT sits 24h off hard legs and will read a few seconds per km slow. Expect 19:00–19:30 and take it as a floor, not a ceiling. If km 1 tells you today is not the day, make it 3km hard and keep the day: the October paces have already been re-set off yesterday’s 8×1km and no longer wait on this number. The week stands at 265 TRIMP against a 350 floor, so this is the session that puts it in band"}] },
    { date:"2026-10-03", dow:"SAT", label:"Oct 3", sessions:[{type:"plan",text:"Optional · Z2 run 40min · the week's flex session, drop it without guilt"}] },
    { date:"2026-10-04", dow:"SUN", label:"Oct 4", sessions:[{type:"rest",text:"Full rest · family day"}] },
  ]},
  { week:5, label:"Oct 5–11", theme:"Base I · Aerobic", days:[
    { date:"2026-10-05", dow:"MON", label:"Oct 5", sessions:[{type:"plan",text:"GYM 60min · compromised ski FIRST: [1000m ski → 1km treadmill @ 4:15] ×3 continuous · RE-ANCHORED on 30 Sep: you skied 1000m in 3:57 straight off a 93min singles match, just 3s off your fresh 3:54 — tired legs cost ski almost nothing, so the 4:15 asked here yesterday was 18s too soft to teach anything · ski every rep under 4:05, committed, and do NOT pace the ski to protect the run · THE RUN IS NOW THE MEASUREMENT: hold 4:15 per km, Athens R2 pace, and note whether rep 3 still holds it. That is the real Athens question — you skied 4:18 at station 1 while essentially fresh because a committed ski felt like it would cost the next seven runs · then strength 25min: sled pull 6×25m heavy + lunges 4×50m unbroken · READ THE WEEKEND FIRST, because it did not wash through in a day. 2 Oct was blank on an RHR of 54; 3 Oct was worse — RHR 62, sixteen beats above the top of your 38–46 range and the highest reading anywhere in your record, HRV 43, respiration 15, and a second night running with no REM at all. Sunday read RHR 40, HRV 79, respiration 12 and ten and a half hours asleep with 145 minutes of REM back, and THIS morning confirms it: RHR 40 again, HRV 94 against a baseline of 83 — your first reading above baseline since 1 Oct — respiration 11, nine and a third hours asleep with 141 minutes of REM and a sleep score of 95. Two clean mornings, REM restored both nights, so the RHR-above-46 gate written into this line yesterday did NOT fire and nothing here is degraded: take it exactly as written. One correction to that same line, which told you that you arrive off three completely blank days — 2, 3 and 4 Oct. You ran yesterday: 57min Z2 at an average of 123, 52 TRIMP, on a day the plan asked for nothing at all. That was the right call, and it is the difference between the week closing at 327 and the 265 you were shown. So you arrive off two days lost to the excursion and one deliberate easy re-entry, which is a better platform for three compromised ski reps than three days of nothing would have been — do not treat this as a session you have to climb back into · save it as \"Ski + run\""}] },
    { date:"2026-10-06", dow:"TUE", label:"Oct 6", sessions:[{type:"plan",text:"⏱ KEY RUN · threshold 5×1km @ 4:06, 90s jog · evening · THIS IS NOW THE RUNNING BENCHMARK, because Friday’s standalone 5km did not happen. That day was blank, on an RHR of 54 and under four hours of sleep, so it was not a refusal — but it is the second blank benchmark day out of two in three weeks: 28 Sep’s double TT and 2 Oct’s 5km, both of them trips made for no other purpose. The one benchmark you did take, 30 Sep’s 3:57, was bolted onto a night you were already out of the house. So the running measurement stops being a trip of its own and lives here, on a Tuesday evening you have attended 7 weeks in 8, inside a session that was already race-shaped: kilometre reps at the Copenhagen budget pace read Copenhagen better than a flat 5km ever did. Write every rep down — the number that matters is the gap between rep 1 and rep 5, not the average. RE-PRICED off 1 Oct: you ran 8×1km at 4:01 on a day the plan asked for nothing, so the 4:15 this line used to ask for was 14s/km slower than a session you did unprompted, and 9s/km slower than the 4:06 the Copenhagen budget needs you to hold with a station in front of every km. Athens averaged 4:18 across R2–R8 WITH stations, so a KEY RUN at 4:15 was barely faster than your compromised race pace and could never build 4:06. From here the Tuesday pace is pinned at 4:06 and the progression is density, not pace: 5 reps now, 6 next week, recovery coming down. Monday’s gym trip still holds 4:15 on purpose — that km comes straight off a maximal 1000m and is held constant so the weeks compare. Hold 4:06 to the last rep; if rep 4 drifts, stop at 5 and say so · READ MONDAY FIRST, because it changes what tonight is for. The erg fell apart — 4:02 → 4:19 → 4:24, a 22-second fade — while the treadmill kilometres got FASTER: 4:08 → 4:00 → 4:00. Your engine did not fade and your legs did not fade; your lats did. Tonight is the control for exactly that reading, five reps pinned at 4:06 with nothing in front of them. If rep 5 is still 4:06, the fade is local to the pull, and next Monday has already been rewritten to chase the fade instead of a faster single rep. If these drift too then the problem is systemic and Monday was never an upper-body story · AND READ THIS MORNING, which is not what it looks like at a glance: HRV 52 against a baseline of 75 is 23 below, the biggest negative delta since 3 Oct — but it carries none of the 2–3 Oct signature. RHR is 43, inside your 38–46 range, where the excursion read 54 and then 62; you slept nearly nine hours with 132 of deep and 114 of REM on the clock, where those two nights gave under four hours and then under six, with no REM at all on either. This is Monday’s bill arriving on schedule — a maximal double at a max of 175, a full lifting session, four short rides — and an acute drop the morning after your hardest session in three weeks is the system working, not the excursion coming back. Expect it low again tomorrow; judge the week on Thursday, not today"}] },
    { date:"2026-10-07", dow:"WED", label:"Oct 7", sessions:[{type:"hyrox",text:"Hyrox circle @ Gym+ · evening, whichever evening it runs"},{type:"plan",note:true,text:"Inside the circle: take the SKI option wherever the block offers a choice — top 29.8%, your weakest element. You do ski, but only ever bolted to something else: 1km inside the 16 Aug strength session, again inside the 29 Aug Hyrox session. A standalone erg trip has gone 0-for-3. Put the word ski in the activity title so it is visible. The timed roxzone circuit that used to sit on this day has moved to Thursday, because it depended on this circle running and five circles since August landed on four different weekdays — if the circle DOES run tonight, clock the eight transitions inside it anyway and the measurement is free."}] },
    { date:"2026-10-08", dow:"THU", label:"Oct 8", sessions:[{type:"plan",text:"Z2 run 40min · morning · outdoors, easy"},{type:"plan",text:"⏱ Roxzone circuit · 15min bolted onto the end of this morning’s Z2 run, nothing extra to travel to · 8× [30s hard station → jog 100m], clock every transition and write all eight numbers down · Athens averaged 0:43 a transition; 0:36 is the number to beat · MOVED OFF WEDNESDAY, and this is why: it was written ‘run it even if the circle does not’, which made the first roxzone measurement you have ever taken a trip of its own — and a trip of its own has gone 0-for-4: the 23 Sep and 24 Sep standalone sessions, the 28 Sep double TT, the 2 Oct 5km. The one benchmark that landed, 30 Sep’s 3:57, hung off an evening you were already out of the house. The circle cannot host it either: five circles since August landed Mon 24 Aug, Mon 31 Aug, Wed 16 Sep, SUN 20 Sep and FRI 25 Sep — one Wednesday in five. Thursday is 8/9 attended since 3 Aug and needs no venue, which matters because you have entered a gym on a Thursday zero times in nine weeks · stations are burpee broad jumps and step-ups, nothing to load · PUT THE WORD ROXZONE IN THE TITLE, otherwise tomorrow cannot tell that it happened · this is the bucket that went backwards from Riga (+29s), missed its Athens plan by 1:25, and carries 92 of the 287 seconds the Copenhagen budget needs · AND IF THE DASHBOARD SHORTENS THIS, KEEP ALL EIGHT ANYWAY — though the readiness half of that warning is now void, because overnight came back strong. HRV 93 against a baseline of 67 is +26, your best delta since 1 Oct, on an RHR of 44 inside your 38–46 range. This line was written when HRV read 56 against 69 and the gate was easing quality work; it is not firing this morning and nothing is being held back on intensity. Tuesday said expect it low again and judge the week on Thursday — this is Thursday, and the verdict is that the suppression was Monday’s bill arriving, not the 2–3 Oct excursion coming back. What IS still live is the volume governor: the week projects past its ceiling, so the 15min above may be rewritten to 10min. It is right about the volume and wrong about this one session, because what is being measured is eight transition times, and 0:36 for 100m is six-minute-kilometre jogging, not a maximal effort. Take the stations controlled instead of flat out, but keep all eight transitions and keep the clock running. Five numbers are not a baseline, and the next two Thursdays are written to beat these eight"}] },
    { date:"2026-10-09", dow:"FRI", label:"Oct 9", sessions:[{type:"plan",text:"Long run 75min · last 15min @ 4:30/km"}] },
    { date:"2026-10-10", dow:"SAT", label:"Oct 10", sessions:[{type:"plan",text:"Long run 70min Z2 · you asked for 1:30 and 70min is the answer: your longest run in ten weeks is 1:06, nothing above 1:14 exists in the record, and 90min is a 36% jump off six hours of court legs. All of it conversational, no fast finish — 75min only if it still feels genuinely easy at 70. This week gave running 52 minutes against 238 TRIMP from the court, which is why today is the long run and not the 40min flex it was written as."}] },
    { date:"2026-10-11", dow:"SUN", label:"Oct 11", sessions:[{type:"rest",text:"Full rest · family day"}] },
  ]},
  { week:6, label:"Oct 12–18", theme:"Base I · Aerobic", days:[
    { date:"2026-10-12", dow:"MON", label:"Oct 12", sessions:[{type:"plan",text:"GYM 60min · compromised ski: [1000m ski → 1km treadmill] ×3 continuous, then sled pull heavy + wall balls 3×25 + core. Every ski rep under 4:10 AND rep 3 within 10s of rep 1 — 5 Oct went 4:02/4:19/4:24, so the fade is the target and the ceiling is already yours. The treadmill is a ceiling at 4:10 per kilometre, not a target — every second you take off it is stolen from the next erg rep; save it as \"Ski + run\"."}] },
    { date:"2026-10-13", dow:"TUE", label:"Oct 13", sessions:[{type:"plan",note:true,text:"The evening Z2 run that used to sit here is gone: a standalone easy run was prescribed on 29 Sep, 3 Oct and 8 Oct and trained on none of the three. Running this week is Thursday’s threshold set and Friday’s long run, both at full length."}] },
    { date:"2026-10-14", dow:"WED", label:"Oct 14", sessions:[{type:"plan",text:"SKI 20min · 6×500m @ 1:59 off 90s, straight after the 13:00 match so the erg is compromised rather than fresh. The 40min run that used to sit in front of it is gone — on 30 Sep you skied 1000m in 3:57 off a 93min singles match, 3s off your fresh 3:54, so the court already supplies the tired legs. Hold 1:59 to rep 6, put the word ski in the title, and 4×500m off 60s counts in full."},{type:"hyrox",note:true,text:"Hyrox circle @ Gym+ · if it runs tonight. It has not run since 25 Sep, so this is a reminder rather than a session and the ski above does not wait on it."}] },
    { date:"2026-10-15", dow:"THU", label:"Oct 15", sessions:[{type:"plan",text:"⏱ KEY RUN · threshold 5×1km @ 4:06, 90s jog · 45min door to door, late morning. Five reps and not six because 6 Oct never happened — rep 5 against rep 1 is the number, and if it holds then Monday’s erg fade is a lat problem and not an engine one. The 45min is written in on purpose, so a hot week trims minutes off the warmup instead of reps off the set."}] },
    { date:"2026-10-16", dow:"FRI", label:"Oct 16", sessions:[{type:"rest",text:"Recovery day · a walk if you want one, nothing structured, nothing timed. Yesterday was the second-worst wellness day in your whole record — HRV 31, RHR 68, breathing 19, five hours of broken sleep with no REM — and RHR is still 51 this morning against a 38–46 range. Tomorrow carries the distance; today is for getting well."}] },
    { date:"2026-10-17", dow:"SAT", label:"Oct 17", sessions:[{type:"plan",text:"Long run 1h10 Z2 · last night’s HRV never reached the dashboard, so this one is gated on your own watch and nothing else. Under 48 run the full hour and ten easy; 48 to 49 cut it to half an hour and say so in the title; at 50 and above do not go at all, because that is a third bad night and the weekend is written off. Running has had no minutes at all this week against 159 on court, so if the number lets you go, go."}] },
    { date:"2026-10-18", dow:"SUN", label:"Oct 18", sessions:[{type:"rest",text:"Full rest · family day"}] },
  ]},
  { week:7, label:"Oct 19–25", theme:"Base I · Aerobic", days:[
    { date:"2026-10-19", dow:"MON", label:"Oct 19", sessions:[{type:"plan",text:"GYM 50min · compromised ski: [1000m ski → 1km treadmill] ×2 continuous, then sled pull 6×25m + lunges 3×50m, both light. Two reps and not three because your last erg was 8 Oct and your last run 10 Oct — eleven and nine days — and the ×3 fade test on 26 Oct has to measure fade, not a layoff. This morning is the best wellness reading since the illness, HRV 113 against a baseline of 77 and RHR back to 42 inside your 38–46 range, so today’s restraint is about the layoff and nothing else. Take no split, treadmill stays a ceiling at 4:10 per kilometre, and save it as \"Ski + run\"."}] },
    { date:"2026-10-20", dow:"TUE", label:"Oct 20", sessions:[] },
    { date:"2026-10-21", dow:"WED", label:"Oct 21", sessions:[{type:"plan",text:"SKI 20min · 15min easy treadmill first so the erg is compromised rather than fresh, then 4×500m @ 1:59 off 90s, then lat pulldown 4×10 — in the daytime, because court is booked for 20:30. The sled pull is out and it stays four reps rather than six: yesterday’s 79min match was your first training in six days, your last erg was 8 Oct, and tomorrow’s 5×1km is the week’s measurement, not this. Hold 1:59 to rep 4 and put the word ski in the title."}] },
    { date:"2026-10-22", dow:"THU", label:"Oct 22", sessions:[{type:"plan",text:"⏱ KEY RUN · threshold 5×1km @ 4:06, 90s jog · 50min door to door, late morning. Five reps and not six because this is your first run in twelve days, not because 4:06 is in doubt — you ran 8×1km at 4:01 unprescribed on 1 Oct, so the pace is already yours and only the layoff is new. Hold 4:06 to rep 5 and 6×1km off 75s is yours on 29 Oct; the 50min is written in so a heavy week trims warmup, never reps."}] },
    { date:"2026-10-23", dow:"FRI", label:"Oct 23", sessions:[{type:"plan",text:"Long run 1h15 · last 3km @ 4:30/km · five minutes longer than the 1h10 you actually ran on 10 Oct, which is the last long run that landed. The length is spelled 1h15 and the finish in kilometres on purpose: written as a bare number of minutes the governor was showing you 1h35 this morning, well past anything you have run in six weeks. Hold 4:30 to the last kilometre; drift means finish easy and write it down."}] },
    { date:"2026-10-24", dow:"SAT", label:"Oct 24", sessions:[{type:"plan",note:true,text:"Today is the long run and Friday is why: it went to the gym instead, so this is the week’s only one. 1h15, all of it conversational, and the closing 3km at 4:30/km is gone — a fast finish has been written three times and run none, while the one long run that has landed since September, the 1h10 of 10 Oct, carried no quality at all. Take it indoors if that is what gets it done."}] },
    { date:"2026-10-25", dow:"SUN", label:"Oct 25", sessions:[{type:"rest",text:"Full rest · family day · and today that is also the physiological call: yesterday you woke at HRV 80 against a 105 baseline, resting heart rate 53 against your 38–46 range, breathing 14, with deep sleep down from 142 to 44. You then played 1h29 at a max of 167, the heaviest single session in three weeks. Nothing today, Monday is rest as well, so the next real session is Tuesday."}] },
  ]},

  { week:8, label:"Oct 26–Nov 1", theme:"Base I · Aerobic", days:[
    { date:"2026-10-26", dow:"MON", label:"Oct 26", sessions:[{type:"rest",text:"Rest · a walk if you want one, nothing structured. Everything Monday used to carry has moved onto tomorrow’s court trip: this slot is 1-for-3 since 5 Oct, and taking it out is what buys Thursday its full 50min for six reps and Wednesday all six of its 500s instead of a 9% trim across both. Rest is the session."}] },
    { date:"2026-10-27", dow:"TUE", label:"Oct 27", sessions:[{type:"plan",text:"GYM 50min · steady ski 15min continuous straight off this morning’s court session, then sled pull 8×25m and lunges 4×50m with the bag never down. No reps and no clock: your last ski was 8 Oct, nineteen days ago, and the four timed ski sets written since then all went untrained while the one ski that did land was ten steady minutes bolted onto a gym trip. Hold the pace of that 8 Oct piece, about 2:10 per 500m, do not chase it faster today, and save it as Ski + strength."}] },
    { date:"2026-10-28", dow:"WED", label:"Oct 28", sessions:[{type:"plan",note:true,text:"Nothing today, and today it is the rest day: eight days without one and form at minus 18, the lowest of this block. Yesterday the gym trip happened and the ski did not, so the erg moves to Friday on the front of the next trip. Tomorrow is the week’s measurement and it wants fresh legs."}] },
    { date:"2026-10-29", dow:"THU", label:"Oct 29", sessions:[{type:"plan",text:"⏱ KEY RUN · 50min, hard running, your shape · the one requirement is 5km at 4:20/km and no slower, in whatever reps and recoveries you want. Written sets are 0-for-3 — 6 Oct went Z2 10km, 15 Oct was the infection, 22 Oct went 8.71km at 5:37 with a max heart rate of 143 — while both tempo runs you picked yourself landed and were harder than the prescription, 8×1km at 4:01 on 1 Oct and 3×2km at 14kmh on 25 Sep. Put the average pace of the fast part in the title so it can be read."}] },
    { date:"2026-10-30", dow:"FRI", label:"Oct 30", sessions:[{type:"rest",text:"Rest · nothing today, and it is the physiological call rather than a preference: nine days without a rest day, form at minus 25 which is the lowest of this block, and 481 of unplanned court load in seven days against a written week of 303. Rest today and tomorrow’s hour and a quarter survives; train today and the plan converts that one too. The erg moves to Tuesday, on the front of the court trip and written there as its own session."},{type:"plan",note:true,text:"Both ergs you did unprompted this month were rowing, so from here on when you are on a machine anyway make it the ski. Written as a session it is 0 for 5 since 12 Oct, so it stops being prescribed and becomes that substitution instead. Tuesday still carries it as a written session and that is the last time it will be written as one."}] },
    { date:"2026-10-31", dow:"SAT", label:"Oct 31", sessions:[{type:"plan",text:"Long run 1h15 · all of it conversational, no fast finish, nothing to hold — time on feet is the whole requirement and the shape is yours, indoors if that helps. It is written on Saturday now rather than Friday: the 1h10 of 10 Oct is the only long run to land since September and it was a Saturday, while four Fridays in this block produced no running at all. The length stays at 1h15 until a 1h15 lands."}] },
    { date:"2026-11-01", dow:"SUN", label:"Nov 1", sessions:[{type:"rest",text:"Nothing asked for · family day, and this is the one the week actually needs: eleven days have passed without a single one under five TRIMP, form sits at minus 27, and yesterday the plan had to downgrade your hour and a quarter to walking to find the day off you had not taken. Sunday has been written as full rest every week of this block and trained on four of six, so this line no longer tells you to pick a different day instead. There is no different day left in this week."}] },
  ]},
  { week:9, label:"Nov 2–8", theme:"Base I · Aerobic", days:[
    { date:"2026-11-02", dow:"MON", label:"Nov 2", sessions:[{type:"rest",text:"A full day off, and it is the week’s one real requirement rather than a gap in it: written rest has gone two for nine over the last three weeks, and the only two that landed were the infection week in mid-October. Eleven days without one is exactly what downgraded Saturday’s hour and a quarter to walking, and the same rule takes next Saturday too if this day goes the way the last nine did. Move it to Wednesday if you must, but no later than that."}] },
    { date:"2026-11-03", dow:"TUE", label:"Nov 3", sessions:[{type:"plan",text:"Ski 1000m for time at the front of the trip, before the lifting, and put the split in the title. Five clockless steady ergs have been written since 12 Oct and not one landed, while both skis that did land were measured pieces: 10min for 2380m on 8 Oct and 4:02 a thousand compromised on 5 Oct. On 25 Oct you did this exact shape unprompted on the rower, a thousand in 3:59, so four minutes at the front of a lift is already something you do."},{type:"plan",text:"Gym 40min: sled pull 8×25m and lunges 4×50m with the bag never down, second in the trip. The content is unchanged from last Tuesday; what changed is that it no longer shares a line with the machine above, so each half is now marked done on its own."}] },
    { date:"2026-11-04", dow:"WED", label:"Nov 4", sessions:[{type:"rest",text:"Full day off, and this is the one the week turns on: Monday was written as the day off and went to the court instead, so fourteen days have now passed without one and form sits at minus 28. The recovery guard reaches two days forward, so a day under five TRIMP here is what keeps Thursday’s benchmark and Saturday’s hour and a quarter off the downgrade to walking — which is exactly what it did to 31 October. Nothing structured; a walk is fine."}] },
    { date:"2026-11-05", dow:"THU", label:"Nov 5", sessions:[{type:"plan",text:"⏱ KEY RUN · 50min, hard running, your shape · 5km at 4:20/km and no slower, any reps you like, and this one has to be readable — outdoors on GPS if you can. Last Thursday landed and it was genuinely hard, max heart rate 172 and training effect 3.7, but it went indoors and came back 3.64km at a ground contact of 344ms, so there is no pace to read out of it. Base II’s threshold reps start from the number this session records, so if it has to be indoors put the treadmill speed in the title."}] },
    { date:"2026-11-06", dow:"FRI", label:"Nov 6", sessions:[{type:"rest",text:"Full day off, and the reason changed overnight: HRV came in at 84 against a baseline of 100, sixteen under, which caps today’s intensity on its own. The rest day this line was written to buy has already happened — yesterday logged nothing at all, the first zero-load day since 19 October — so the guard that turned 31 October’s hour and a quarter into walking is clear and the rides no longer matter. Nothing structured today; tomorrow’s hour and ten is what it protects."}] },
    { date:"2026-11-07", dow:"SAT", label:"Nov 7", sessions:[{type:"plan",text:"Long run 1h10 · all of it conversational, no fast finish, nothing to hold — time on feet is the whole requirement and the shape is yours. Last Saturday of Base I, and it drops to 1h10 because the ladder climbs only after a rung lands: 1h10 landed on 10 Oct, while 1h15 was written for 31 Oct and for today and has landed neither time. It keeps Saturday, though not for the reason written here before — Friday and Saturday have each produced exactly one run in five across this block, and the Friday one was 10.14km on 30 October."}] },
    { date:"2026-11-08", dow:"SUN", label:"Nov 8", sessions:[{type:"rest",text:"Nothing asked for · family day · last day of Base I. Sunday has been written as full rest all block and trained on four of six, so the line no longer claims the day is empty — if it moves, pick it yourself. Base II opens tomorrow and its threshold reps are written off Thursday’s recorded pace."}] },
  ]},

  { week:10, label:"Nov 9–15", theme:"Base II · Threshold", days:[
    { date:"2026-11-09", dow:"MON", label:"Nov 9", sessions:[] },
    { date:"2026-11-10", dow:"TUE", label:"Nov 10", sessions:[] },
    { date:"2026-11-11", dow:"WED", label:"Nov 11", sessions:[{type:"plan",text:"Ski 10min · one piece, before the lift · beat 2380m",why:"Your 10-min best has not moved in five weeks: 2290, 2380, 2330m."},{type:"plan",text:"Gym 40min · upper lift + sled pull 8×25m",why:"Station work only lands when it rides on the lift."}] },
    { date:"2026-11-12", dow:"THU", label:"Nov 12", sessions:[{type:"plan",text:"⏱ KEY RUN · 3×2km at 14.0kmh · 50min all in",why:"You faded to 13.5 on the third rep on 6 Nov — hold 14.0 on all three first."}] },
    { date:"2026-11-13", dow:"FRI", label:"Nov 13", sessions:[{type:"rest",text:"Day off · nothing structured",why:"Friday is the lightest day of your block."}] },
    { date:"2026-11-14", dow:"SAT", label:"Nov 14", sessions:[] },
    { date:"2026-11-15", dow:"SUN", label:"Nov 15", sessions:[{type:"plan",text:"Long run 1h10 · conversational, indoors is fine",why:"You ran 1:12:53 last Sunday, so this rung is already cleared."}] },
  ]},
  { week:11, label:"Nov 16–22", theme:"Base II · Threshold", days:[
    { date:"2026-11-16", dow:"MON", label:"Nov 16", sessions:[{type:"plan",text:"Z2 run 50min · conversational, nothing to hold",why:"Running is your weakest block against the field — top 27.7% at Athens."}] },
    { date:"2026-11-17", dow:"TUE", label:"Nov 17", sessions:[{type:"plan",text:"Ski 10min · one piece, before the lift · beat 2380m",why:"Every erg you have logged was bolted to a lift, so it rides on the gym trip."},{type:"plan",text:"Gym 40min · upper lift + sled pull 8×25m",why:"If the trip slides to another day, take the ski and the sled with it."}] },
    { date:"2026-11-18", dow:"WED", label:"Nov 18", sessions:[{type:"hyrox",text:"Hyrox group 45min · station circuit, go hard",why:"Stations were top 9.6% at Athens; the group circuit is what built them."}] },
    { date:"2026-11-19", dow:"THU", label:"Nov 19", sessions:[{type:"rest",text:"Day off · nothing structured",why:"Rest here so the threshold reps land tomorrow."}] },
    { date:"2026-11-20", dow:"FRI", label:"Nov 20", sessions:[] },
    { date:"2026-11-21", dow:"SAT", label:"Nov 21", sessions:[{type:"plan",text:"⏱ KEY RUN · 3×2km at 14.0kmh · 50min all in",why:"Moved from Fri (tennis that morning, HRV 57 vs 66). 14.5 only after 14.0 holds on all three reps."}] },
    { date:"2026-11-22", dow:"SUN", label:"Nov 22", sessions:[{type:"plan",text:"Long run 1h15 · conversational, indoors is fine",why:"Two conversational runs over 70min landed in the last four days."}] },
  ]},
  { week:12, label:"Nov 23–29", theme:"Base II · Threshold", days:[
    { date:"2026-11-23", dow:"MON", label:"Nov 23", sessions:[{type:"rest",text:"Full rest · zero logged, not even the bike",why:"Ten straight days of load and form at -22; a commute is enough to stop this counting."}] },
    { date:"2026-11-24", dow:"TUE", label:"Nov 24", sessions:[{type:"plan",text:"Ski 16min · 3×1000m at 2:05/500m · 90s gap",why:"Self-paced it settles at 2:10/500m and RPE 6; a given split cannot be settled under."},{type:"plan",text:"Gym 40min · upper lift + sled pull 8×25m",why:"If the trip slides to another day, take the ski and the sled with it."}] },
    { date:"2026-11-25", dow:"WED", label:"Nov 25", sessions:[{type:"plan",text:"Run+ski brick 40min · 4× (1km 4:45 → 500m ski 2:02)",why:"Ski off running legs is the Athens gap — 3:54 fresh, 4:18 raced."}] },
    { date:"2026-11-26", dow:"THU", label:"Nov 26", sessions:[{type:"rest",text:"Day off · nothing heavy for the legs",why:"A heavy leg session here caps tomorrow's reps at Z2 before you start."}] },
    { date:"2026-11-27", dow:"FRI", label:"Nov 27", sessions:[{type:"plan",text:"⏱ KEY RUN · 3×2km at 14.5kmh / 4:08 · 50min all in",why:"All three reps held 4:13/km on 21 Nov — the rung moves, as promised."}] },
    { date:"2026-11-28", dow:"SAT", label:"Nov 28", sessions:[] },
    { date:"2026-11-29", dow:"SUN", label:"Nov 29", sessions:[{type:"plan",text:"Long run 1h15 · conversational, indoors is fine",why:"Repeat the rung until it lands — 1:12:53 is still the longest run of this block."}] },
  ]},
  { week:13, label:"Nov 30–Dec 6", theme:"Base II · Threshold", days:[
    { date:"2026-11-30", dow:"MON", label:"Nov 30", sessions:[{type:"rest",text:"Full rest · zero logged, not even the commute",why:"Six days of load by Sunday; a commute is enough to stop this counting as rest."}] },
    { date:"2026-12-01", dow:"TUE", label:"Dec 1", sessions:[{type:"plan",text:"Ski 21min · 4×1000m at 2:05/500m · 90s gap",why:"All three reps held 2:04/500m on 24 Nov, so the rep count goes up, not the split."},{type:"plan",text:"Gym 40min · upper lift + sled pull 8×25m",why:"If the trip slides to another day, take the ski and the sled with it."}] },
    { date:"2026-12-02", dow:"WED", label:"Dec 2", sessions:[{type:"plan",text:"Compromised brick 50min · 4× (1km 4:45 → 500m ski 2:02)",why:"Ski 2:02/500m off running legs on 25 Nov, three rounds — add the fourth, hold the split."}] },
    { date:"2026-12-03", dow:"THU", label:"Dec 3", sessions:[{type:"rest",text:"Day off · nothing heavy for the legs",why:"A heavy leg session here caps tomorrow's reps at Z2 before you start."}] },
    { date:"2026-12-04", dow:"FRI", label:"Dec 4", sessions:[{type:"plan",text:"⏱ KEY RUN · 4×2km at 14.3kmh / 4:12 · 55min all in",why:"14.5 delivered 14.3 on HRV 84 and again on HRV 42 — a ceiling. Add the rep, hold the split."}] },
    { date:"2026-12-05", dow:"SAT", label:"Dec 5", sessions:[] },
    { date:"2026-12-06", dow:"SUN", label:"Dec 6", sessions:[{type:"plan",text:"Long run 1h10 · conversational, indoors is fine",why:"1h10 landed all three times it was asked — 70:05, 72:53, 71:03 — while 1h15 is nought for four."}] },
  ]},
  { week:14, label:"Dec 7–13", theme:"Base II · Threshold", days:[
    { date:"2026-12-07", dow:"MON", label:"Dec 7", sessions:[{type:"rest",text:"Full rest · zero logged, not even the commute",why:"A commute is enough to stop this counting as rest."}] },
    { date:"2026-12-08", dow:"TUE", label:"Dec 8", sessions:[{type:"tennis",cal:true,text:"Tennis 🎾 · session with Edvinas · 10:00"},{type:"plan",text:"Ski 26min · 5×1000m at 2:05/500m · 90s gap",why:"All four reps held 2:01–2:03/500m at RPE 8 — the fifth rep is the step, not the split."},{type:"plan",text:"Gym 40min · upper lift + sled pull 8×25m",why:"If the trip slides to another day, take the ski and the sled with it."}] },
    { date:"2026-12-09", dow:"WED", label:"Dec 9", sessions:[{type:"plan",text:"Compromised brick 50min · 3× (1km 4:45 → 500m ski 2:02)",why:"Three rounds took 47:40 including your 10-min warm-up, so hold 2:02 to the last one instead of adding a fourth."}] },
    { date:"2026-12-10", dow:"THU", label:"Dec 10", sessions:[{type:"rest",text:"Day off · nothing heavy for the legs",why:"A heavy leg session here caps tomorrow's reps at Z2 before you start."}] },
    { date:"2026-12-11", dow:"FRI", label:"Dec 11", sessions:[{type:"plan",text:"⏱ KEY RUN · 4×2km at 14.3kmh / 4:12 · 55min all in",why:"14.3 is the pace that held twice at three reps; the count climbs, the split does not."}] },
    { date:"2026-12-12", dow:"SAT", label:"Dec 12", sessions:[] },
    { date:"2026-12-13", dow:"SUN", label:"Dec 13", sessions:[{type:"plan",text:"Long run 1h10 · conversational, indoors is fine",why:"1h10 has landed every time it was asked — 70:05, 72:53, 71:03."}] },
  ]},
];


/* ═══════════════════════════════════════════════════════════════════════════
   ADAPTIVE PLAN ENGINE
   ───────────────────────────────────────────────────────────────────────────
   SCHEDULE above is the *intent* — what the block wants, written by hand.
   Everything below derives the *prescription* — what to actually do today,
   given what was really trained and how the body responded to it.

   It is a pure function of the synced data, evaluated on every render. That
   is deliberate: it means the plan is exactly as fresh as the last Garmin
   sync with no second pipeline to keep alive, and an unplanned session shows
   up in the rest of the week the moment the sync picks it up.

   Two hard rules, learned the same way the coach notes were:
     · Never rewrite SCHEDULE from here. The intent stays readable and
       diffable; adaptations are an overlay carrying their own reason.
     · Every adjustment states WHY, in numbers pulled from the data in view.
       An adjustment the athlete cannot audit is one he will ignore.
   ═══════════════════════════════════════════════════════════════════════════ */

/* Duration written into a plan line: "35min", "20–30min" (take the midpoint),
   "1h15". Returns null when the line names no duration, which is the signal to
   fall back to what this session type historically takes him. */
function planDurationMin(text) {
  const t = String(text || "");
  const range = t.match(/(\d+)\s*[–—-]\s*(\d+)\s*\s*min/i);
  if (range) return Math.round((+range[1] + +range[2]) / 2);
  const hm = t.match(/(\d+)\s*h\s*(\d{1,2})/i);
  if (hm) return +hm[1] * 60 + +hm[2];
  const min = t.match(/(\d+)\s*min/i);
  if (min) return +min[1];
  const hr = t.match(/(\d+)\s*h(?:our)?\b/i);
  if (hr) return +hr[1] * 60;
  return null;
}

/* Rewrite the duration inside a plan line by a factor, so a trimmed session
   reads as the number he should actually do rather than the original with a
   footnote. Ranges scale both ends; a line with no duration comes back
   untouched and the caller falls back to an annotation. */
function scaleDuration(text, factor) {
  const round5 = (n) => Math.max(10, Math.round(n / 5) * 5);
  let hit = false;
  let out = String(text || "").replace(/(\d+)\s*([–—-])\s*(\d+)\s*min/i, (m, a, dash, b) => {
    hit = true; return `${round5(+a * factor)}${dash}${round5(+b * factor)}min`;
  });
  if (!hit) out = out.replace(/(\d+)\s*min/i, (m, a) => { hit = true; return `${round5(+a * factor)}min`; });
  return hit ? out : null;
}

/* Intensity a planned line is asking for, as an expected average HR.
   Keyword-driven because the plan text is the only statement of intent that
   exists before the session happens; where the text says nothing, the model
   built from his own history supplies the number. CPET zones, running values
   (bike zones +10): A <125 · B 125–142 · C 142–156 · D 156–177 · E >177. */
const PLAN_INTENSITY = [
  [/\brest\b|family day|full rest|no training/i, 0],
  [/sauna|massage|mobility|walk only|easy walk/i, 0],
  [/\bZ1\b|very easy|purely to move blood/i, 112],
  [/⏱|time trial|\bTT\b|threshold|KEY RUN|\bsim\b|simulation|race pace|unbroken/i, 168],
  [/roxzone|circuit|compromised/i, 162],
  [/hyrox|circle @/i, 156],
  [/strength|sled|lunge|pulldown|wall ball|core/i, 126],
  [/\bZ2\b|easy|conversational|long run|technique|spin|swim|jog/i, 138],
  [/moderate|erg|\bski\b|\brow\b/i, 146],
];

function planIntensity(session, model) {
  const t = String(session.text || "");
  // "Tennis 🎾 or full rest — your call" is typed `rest` but is a real session
  // half the time, so the tennis test comes before the rest test.
  if (session.type === "tennis" || /tennis/i.test(t)) return model.tennis.hr;
  if (session.type === "rest") return 0;
  for (const [re, hr] of PLAN_INTENSITY) if (re.test(t)) return hr;
  return model.plan.hr;
}

/* What his sessions actually cost him, by type, from the last 90 days.
   Medians rather than means so one 70-minute race does not distort the
   tennis estimate. Falls back to the defaults when a type has no history —
   which is the case for ski/row early in a block. */
function loadModel(enriched) {
  const med = (xs) => {
    const s = xs.filter(v => v > 0).sort((a, b) => a - b);
    return s.length ? s[Math.floor(s.length / 2)] : null;
  };
  const recent = enriched.filter(a => a._days >= 0 && a._days <= 90);
  const build = (pred, fbHr, fbMin) => {
    const set = recent.filter(pred);
    return {
      hr: med(set.map(a => a._avgHR)) || fbHr,
      min: med(set.map(a => a._dur / 60)) || fbMin,
      n: set.length,
    };
  };
  return {
    tennis:   build(isTennis, 138, 75),
    run:      build(isRun, 145, 45),
    strength: build(isStrength, 126, 45),
    hyrox:    build(isHyrox, 156, 60),
    plan:     build(a => a._avgHR > 0, 140, 45),
  };
}

/* Estimated TRIMP a planned session would cost. Duration from the line if it
   names one, otherwise from history. Used only to project the week forward —
   completed days always use the real measured TRIMP. */
const Z2_HR = 138;

function estTrimp(session, model, hrOverride) {
  if (isInfoLine(session)) return 0;
  const hr = hrOverride || planIntensity(session, model);
  if (!hr) return 0;
  const t = String(session.text || "");
  let min = planDurationMin(t);
  if (min == null) {
    if (session.type === "tennis" || /tennis/i.test(t)) min = model.tennis.min;
    else if (/hyrox|circle @/i.test(t)) min = model.hyrox.min;
    else if (/strength|sled/i.test(t)) min = model.strength.min;
    else if (/run|jog|km/i.test(t)) min = model.run.min;
    else min = model.plan.min;
  }
  return calcTRIMP(hr, min) * (isOptionalLine(session) ? 0.5 : 1);
}

/* Does a logged activity satisfy a planned session? Ordered most specific
   first: the roxzone line says "station → jog → station" and would otherwise
   be claimed by a run. */
const ergText = (a) => (a.Title || "") + " " + (a["Activity Type"] || "");
const SESSION_MATCHERS = [
  [/tennis/i,                      (a) => isTennis(a)],
  [/hyrox|circle @|roxzone/i,      (a) => isHyrox(a) || /hyrox|circle|roxzone/i.test(a.Title || "")],
  [/sauna|massage/i,               (a) => isRecovery(a)],
  [/strength|sled|lunge|pulldown|wall ball|\bgym\b|\blift\b/i, (a) => isStrength(a)],
  // Never a strength session: its title lists exercises ("Barbell row 50"), which read as an erg.
  // A ski line needs the SkiErg and a row line the rower; a plain "erg" line takes either.
  [/\bski\b/i,                     (a) => !isStrength(a) && /\bski/i.test(ergText(a))],
  [/\brow\b/i,                     (a) => !isStrength(a) && /\brow/i.test(ergText(a))],
  [/erg/i,                         (a) => !isStrength(a) && /\bski|\brow|erg\b|elliptical/i.test(ergText(a))],
  [/swim/i,                        (a) => /swim/i.test(a["Activity Type"] || "")],
  [/spin|bike|cycl/i,              (a) => /cycl|bike/i.test(a["Activity Type"] || "")],
  [/run|jog|km\b|\bTT\b/i,         (a) => isRun(a)],
];

/* A plan line that reminds rather than prescribes — "Debrief: roxzone drills
   are the next block's headline — see RACE → what Athens says". It names no
   duration and asks for no work, but it mentions a station, so the matchers
   claim it and it was costing 63 TRIMP of imaginary training, which alone
   pushed the week over its ceiling and trimmed a real session.

   `note: true` on the SCHEDULE line is the explicit way to say so; the
   heuristic below catches the ones nobody remembered to mark. It is
   deliberately narrow — a line that names a duration is always a session. */
const INFO_PHRASE = /\bdebrief\b|\bsee (RACE|TRAIN|BODY|TODAY)\b/i;

function isInfoLine(s) {
  if (s.note) return true;
  const t = String(s.text || "");
  if (planDurationMin(t) != null) return false;
  if (s.type === "tennis" || s.type === "hyrox" || s.type === "race") return false;
  if (INFO_PHRASE.test(t)) return true;
  return !SESSION_MATCHERS.some(([re]) => re.test(t));
}

/* Lines that offer a choice — "Tennis or full rest, your call" — are costed at
   half, because over a block that is what they average out to. */
const isOptionalLine = (s) => /\byour call\b|\boptional\b|\bOR\b|\bor full rest\b|\bunconfirmed\b/i.test(String(s.text || ""));

/* Runs are not interchangeable. An easy 70-minute jog must not tick the
   threshold session, and a 35-minute run must not tick the long run — once a
   session can be claimed from any day of the week, that would let a recovery
   jog on Wednesday cross off Thursday's key run. */
function runFits(session, a) {
  const t = String(session.text || "");
  if (/long run/i.test(t)) { const want = planDurationMin(t); return !want || a._dur / 60 >= want * 0.85; }
  if (/⏱|KEY RUN|threshold|tempo|time trial|\bTT\b/i.test(t))
    return a._avgHR >= 138 || parseNum(a["Max HR"]) >= 160 || /tempo|thr?eshold|interval|\d\s*[x×]\s*\d|\bTT\b/i.test(a.Title || "");
  return true;
}

function sessionSatisfiedBy(session, done) {
  const t = String(session.text || "");
  if (session.type === "tennis" && done.some(isTennis)) return done.find(isTennis);
  for (const [re, match] of SESSION_MATCHERS) {
    if (re.test(t)) { const hit = done.find(a => match(a) && (!isRun(a) || runFits(session, a))); if (hit) return hit; }
  }
  return null;
}

const isRestSession = (s) => s.type === "rest" && !/tennis/i.test(s.text || "");

/* ── the engine ──────────────────────────────────────────────────────────── */
function adaptPlan({ ana, health, hrvBaseline: base }) {
  const { enriched, atl, ctl, tsb, daysSinceHard } = ana;
  const daily = health.daily || [];
  const todayRow = daily[daily.length - 1] || {};
  const hrv = todayRow.hrv || null;
  const lastSleep = (health.sleep || [])[health.sleep.length - 1];
  const sleepMin = lastSleep ? lastSleep.deep + lastSleep.rem + lastSleep.light : null;
  const R = readiness(tsb, daysSinceHard, hrv, base);
  const hrvDelta = hrv && base ? hrv - base : null;
  const model = loadModel(enriched);

  const doneByDate = {};
  enriched.forEach(a => { (doneByDate[a._date] = doneByDate[a._date] || []).push(a); });
  const trimpOn = (d) => (doneByDate[d] || []).reduce((s, a) => s + a._trimp, 0);

  const wkIdx = SCHEDULE.findIndex(w => w.days.some(d => d.date === TODAY));
  const week = wkIdx >= 0 ? SCHEDULE[wkIdx] : null;

  const adjustments = [];
  const note = (date, label, why, kind) => adjustments.push({ date, label, why, kind });

  /* ── signals the rules fire on ─────────────────────────────────────────── */
  // Hard days back-to-back immediately before today.
  const HARD_TRIMP = 55;
  let consecutiveHard = 0;
  for (let i = 1; i <= 4; i++) {
    const d = new Date(TODAY); d.setDate(d.getDate() - i);
    if (trimpOn(d.toISOString().slice(0, 10)) >= HARD_TRIMP) consecutiveHard++;
    else break;
  }
  // Days since a genuine rest day (no logged load at all).
  let daysSinceRest = 0;
  for (let i = 1; i <= 14; i++) {
    const d = new Date(TODAY); d.setDate(d.getDate() - i);
    if (trimpOn(d.toISOString().slice(0, 10)) > 5) daysSinceRest++;
    else break;
  }

  /* ── week accounting ───────────────────────────────────────────────────── */
  let governor = null;
  if (week) {
    const days = week.days;
    const target = getWeekTarget(days[0].date, days[days.length - 1].date);
    const mid = (target.lo + target.hi) / 2;
    const todayIdx = days.findIndex(d => d.date === TODAY);

    const doneTrimp = days.filter(d => d.date <= TODAY).reduce((s, d) => s + trimpOn(d.date), 0);
    // Half-credit for today: the day is in progress, judging it as complete
    // makes every morning look behind schedule.
    const elapsed = Math.max(0.5, todayIdx + 0.5);
    const expected = mid * (elapsed / days.length);
    const pace = expected > 0 ? doneTrimp / expected : 1;

    // What the untouched plan still asks for, from today on.
    const remainingPlanned = days.filter(d => d.date >= TODAY).reduce((s, d) => {
      const already = doneByDate[d.date] || [];
      return s + d.sessions.reduce((ss, sn) =>
        ss + (d.date === TODAY && sessionSatisfiedBy(sn, already) ? 0 : estTrimp(sn, model)), 0);
    }, 0);

    const projected = Math.round(doneTrimp + remainingPlanned);
    governor = {
      target, mid, doneTrimp: Math.round(doneTrimp), remainingPlanned: Math.round(remainingPlanned),
      projected, pace, elapsed, totalDays: days.length, todayIdx,
      over: projected > target.hi, under: projected < target.lo,
      theme: week.theme, label: week.label, weekNo: week.week,
    };
  }

  /* ── the scaling decision, one number the rules share ──────────────────── */
  // >1 means do more than written, <1 means do less. Kept inside a band so no
  // single signal can erase a session on its own.
  let scale = 1, scaleWhy = [];
  if (governor) {
    if (governor.projected > governor.target.hi && governor.target.hi > 0) {
      const need = governor.target.hi - governor.doneTrimp;
      const f = governor.remainingPlanned > 0 ? need / governor.remainingPlanned : 1;
      if (f < 0.95) {
        scale = Math.max(0.6, f);
        scaleWhy.push(`week projects ${governor.projected} TRIMP against a ${governor.target.lo}–${governor.target.hi} ceiling`);
      }
    } else if (governor.projected < governor.target.lo && governor.target.lo > 0 && R >= 7) {
      scale = Math.min(1.25, governor.target.lo / Math.max(1, governor.projected));
      scaleWhy.push(`week projects ${governor.projected} TRIMP, under the ${governor.target.lo} floor, and readiness is ${R}/10`);
    }
  }

  // Readiness overrides volume: a suppressed morning caps the day regardless
  // of what the week's arithmetic wants.
  let easeHard = false, easeWhy = null;
  if (R <= 3) { easeHard = true; easeWhy = `readiness ${R}/10`; }
  else if (hrvDelta != null && hrvDelta <= -10) { easeHard = true; easeWhy = `HRV ${hrv}ms is ${Math.abs(hrvDelta)}ms under the ${base}ms baseline`; }
  else if (sleepMin != null && sleepMin < 360) { easeHard = true; easeWhy = `${fmtMin(sleepMin)} of sleep last night`; }
  else if (consecutiveHard >= 3) { easeHard = true; easeWhy = `${consecutiveHard} hard days back to back`; }
  if (easeHard && hrvDelta != null && hrvDelta > -10 && R > 3 && consecutiveHard < 3 && sleepMin >= 360) easeHard = false;

  const forceRest = daysSinceRest >= 9 && tsb < -15;

  /* ── apply to every day from today forward ─────────────────────────────── */
  const HARD_HR = 155;
  const adaptDay = (day, inCurrentWeek) => {
    const done = doneByDate[day.date] || [];
    const past = day.date < TODAY, isToday = day.date === TODAY;
    const sessions = day.sessions.map((s) => {
      const out = { ...s, _orig: s.text, _status: "planned", _adj: null };
      const hit = sessionSatisfiedBy(s, done);
      if (hit) {
        out._status = "done";
        out._doneWith = hit;
        return out;
      }
      if (past) { out._status = (isRestSession(s) || isInfoLine(s)) ? "planned" : "missed"; return out; }
      if (isRestSession(s) || isInfoLine(s)) return out;
      if (!inCurrentWeek && !isToday) return out;      // only steer the live week

      const hr = planIntensity(s, model);
      const hard = hr >= HARD_HR;

      // R3 — readiness gate. Applies to today and tomorrow only; beyond that
      // the physiology in view is too old to prescribe from.
      const withinGate = isToday || daysAgo(day.date) >= -1;
      if (easeHard && hard && withinGate) {
        out._status = "adjusted";
        out._adj = { kind: "ease", label: "Ease off",
                     detail: "Hold it at Z2 — drop the intervals, the timing and the max efforts. Same duration.",
                     why: easeWhy };
        note(day.date, "Quality work eased to Z2", easeWhy, "ease");
        return out;
      }

      // R4 — weekly volume governor.
      if (scale < 0.95) {
        if (scale <= 0.72 && !hard && s.type !== "tennis" && /optional|OR /i.test(s.text)) {
          out._status = "adjusted";
          out._adj = { kind: "drop", label: "Skip", detail: "Drop this one entirely.", why: scaleWhy[0] };
          note(day.date, "Optional session dropped", scaleWhy[0], "drop");
          return out;
        }
        const scaled = scaleDuration(s.text, scale);
        if (scaled && scaled !== s.text) {
          out._status = "adjusted";
          out.text = scaled;
          out._adj = { kind: "trim", label: `−${Math.round((1 - scale) * 100)}%`,
                       detail: `Was: ${s._orig || s.text}`, why: scaleWhy[0] };
          note(day.date, `Volume cut ${Math.round((1 - scale) * 100)}%`, scaleWhy[0], "trim");
          return out;
        }
        if (hard) {
          out._status = "adjusted";
          out._adj = { kind: "trim", label: "Shorten",
                       detail: "Cut roughly a quarter of the working sets.", why: scaleWhy[0] };
          note(day.date, "Working sets cut", scaleWhy[0], "trim");
        }
        return out;
      }
      if (scale > 1.05) {
        const scaled = scaleDuration(s.text, scale);
        if (scaled && scaled !== s.text) {
          out._status = "adjusted";
          out.text = scaled;
          out._adj = { kind: "add", label: `+${Math.round((scale - 1) * 100)}%`,
                       detail: `Was: ${s._orig || s.text}`, why: scaleWhy[0] };
          note(day.date, `Volume raised ${Math.round((scale - 1) * 100)}%`, scaleWhy[0], "add");
        }
        return out;
      }
      return out;
    });

    // R7 — no rest day in over a week while form is negative. Convert the
    // next day that is already light rather than inventing a rest day.
    if (forceRest && (isToday || daysAgo(day.date) >= -2) && sessions.every(s => s._status !== "done")) {
      const light = sessions.every(s => planIntensity(s, model) < HARD_HR);
      if (light && sessions.length && !sessions.some(s => s._adj)) {
        sessions.forEach(s => {
          if (isRestSession(s)) return;
          s._status = "adjusted";
          s._adj = { kind: "ease", label: "Recovery",
                     detail: "Keep it to walking or mobility. Take the rest day.",
                     why: `${daysSinceRest} days without a rest day and form is ${tsb.toFixed(0)}` };
        });
        note(day.date, "Converted to a recovery day",
             `${daysSinceRest} days without a rest day and form is ${tsb.toFixed(0)}`, "ease");
      }
    }

    // Unplanned work: anything logged that no line in the plan asked for.
    // No TRIMP floor here — a 10-minute swim the plan never mentioned is still
    // unplanned, and splitting it into a second "done but unasked" bucket gave
    // the same fact two different colours on the same card.
    const claimed = new Set(sessions.map(s => s._doneWith).filter(Boolean));
    const unplanned = done.filter(a => !claimed.has(a));

    return { ...day, sessions, _done: done, _unplanned: unplanned, _trimp: Math.round(trimpOn(day.date)) };
  };

  const weeks = SCHEDULE.map((w, i) => ({ ...w, days: w.days.map(d => adaptDay(d, i === wkIdx)) }));
  const todayDay = weeks.flatMap(w => w.days).find(d => d.date === TODAY) || null;

  /* The week is a checklist, not a calendar. He trains the sessions the block
     asks for, but rarely on the weekday they were written against — so a line
     is done when a matching activity lands on ANY day of the live week, and
     that activity stops being listed as extra work on the day it happened.
     Until the week closes, a line whose day has passed is still open. */
  if (wkIdx >= 0) {
    const wdays = weeks[wkIdx].days;
    wdays.forEach(day => day.sessions.forEach(s => {
      if (s._status === "done" || isRestSession(s) || isInfoLine(s) || s.type === "tennis") return;
      for (const other of wdays) {
        if (other === day || other.date > TODAY) continue;
        const hit = sessionSatisfiedBy(s, other._unplanned);
        if (!hit) continue;
        s._status = "done"; s._doneWith = hit; s._doneOn = other.date; s._adj = null;
        other._unplanned = other._unplanned.filter(a => a !== hit);
        break;
      }
      if (s._status === "missed") s._open = true;
    }));
  }

  /* Second pass: what the week costs once the adjustments above are honoured.
     The raw projection is what triggered the trim, so a budget card showing
     only that would keep claiming an overshoot the plan on screen no longer
     commits to — and the trim would look like it had done nothing. */
  if (governor && wkIdx >= 0) {
    const priceOf = (sn) =>
      sn._status === "done" || sn._adj?.kind === "drop" ? 0
        : sn._adj?.kind === "ease" ? estTrimp(sn, model, Z2_HR)
        : estTrimp(sn, model);
    const remainingAdapted = weeks[wkIdx].days
      .filter(d => d.date >= TODAY)
      .reduce((s, d) => s + d.sessions.reduce((ss, sn) => ss + priceOf(sn), 0), 0);
    governor.projectedRaw = governor.projected;
    governor.projected = Math.round(governor.doneTrimp + remainingAdapted);
    governor.trimmedBy = governor.projectedRaw - governor.projected;
  }

  // Unplanned load over the trailing week — the thing that makes the rest of
  // the plan move, and the number he will want to see when it does.
  const plannedDates = new Set(SCHEDULE.flatMap(w => w.days).map(d => d.date));
  let unplanned7 = 0;
  weeks.flatMap(w => w.days)
    .filter(d => d.date <= TODAY && daysAgo(d.date) <= 6)
    // Trivial sessions are shown but not argued from: a 5-minute walk should
    // not read as load that displaced planned work.
    .forEach(d => { unplanned7 += d._unplanned.filter(a => a._trimp > 5).reduce((s, a) => s + a._trimp, 0); });

  return {
    weeks, today: todayDay, governor, adjustments, model,
    signals: {
      readiness: R, hrv, hrvDelta, base, sleepMin, tsb, atl, ctl,
      consecutiveHard, daysSinceRest, forceRest, easeHard, easeWhy,
      scale, scaleWhy: scaleWhy[0] || null, unplanned7: Math.round(unplanned7),
      rhr: todayRow.rhr ?? null,
    },
  };
}

/* ═══════════════════════════════════════════════════════════════════════════
   DESIGN SYSTEM — dark athletic cockpit
   One accent (violet). Colour is reserved for STATUS, never for decoration:
   green = good / on target, amber = watch, red = act. Everything else is
   ink on slate. Numbers are the loudest thing on the screen.
   ═══════════════════════════════════════════════════════════════════════════ */
const T = {
  bg:      "#0b0f19",   // canvas
  bgSoft:  "#0e1422",   // sticky chrome
  panel:   "#121a2b",   // card surface
  panelHi: "#172136",   // raised / hovered surface
  line:    "#232e45",   // card border
  lineDim: "#1a2436",   // inner dividers
  ink:     "#eef2fb",   // primary text
  ink2:    "#97a4bd",   // secondary text
  ink3:    "#5f6b85",   // labels / axis
  accent:  "#8b5cf6",
  accentIn:"#c4b5fd",
  accentBg:"rgba(139,92,246,0.12)",
  ok:      "#34d399",
  okBg:    "rgba(52,211,153,0.10)",
  warn:    "#fbbf24",
  warnBg:  "rgba(251,191,36,0.10)",
  bad:     "#f87171",
  badBg:   "rgba(248,113,113,0.10)",
  info:    "#38bdf8",
  infoBg:  "rgba(56,189,248,0.10)",
  run:     "#fb923c",
};

// Session-type styling for the plan (same keys update-time code expects)
const SS = {
  hyrox:  { bg:"rgba(139,92,246,0.11)", border:"rgba(139,92,246,0.35)", text:"#cbbcff", dot:"#8b5cf6" },
  tennis: { bg:"rgba(56,189,248,0.10)",  border:"rgba(56,189,248,0.30)", text:"#a5dcf7", dot:"#38bdf8" },
  plan:   { bg:"rgba(255,255,255,0.03)", border:"#232e45",               text:"#b7c2d6", dot:"#5f6b85" },
  rest:   { bg:"transparent",            border:"#1c2637",               text:"#6d7992", dot:"#2c3850" },
  race:   { bg:"rgba(251,191,36,0.12)",  border:"rgba(251,191,36,0.40)", text:"#f5cf6d", dot:"#fbbf24" },
  other:  { bg:"rgba(52,211,153,0.10)",  border:"rgba(52,211,153,0.30)", text:"#8fe3c4", dot:"#34d399" },
};

const GLOBAL_CSS = `
:root { color-scheme: dark; }
* , *::before, *::after { box-sizing: border-box; }
html, body { background:${T.bg}; }
body {
  margin:0; color:${T.ink};
  font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;
  -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale;
}
::selection { background:rgba(139,92,246,0.35); }
button, input, textarea { font-family:inherit; }
a { color:${T.accentIn}; }

.wrap { max-width:1280px; margin:0 auto; padding:0 22px; }
@media (max-width:640px){ .wrap { padding:0 14px; } }

.grid { display:grid; gap:12px; }
.g2 { grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); }
.g3 { grid-template-columns:repeat(auto-fit,minmax(168px,1fr)); }
.g4 { grid-template-columns:repeat(auto-fit,minmax(132px,1fr)); }
.g5 { grid-template-columns:repeat(auto-fit,minmax(108px,1fr)); }
.split { display:grid; gap:16px; grid-template-columns:minmax(0,1.4fr) minmax(0,1fr); align-items:start; }
.split-even { display:grid; gap:16px; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); align-items:start; }
@media (max-width:920px){ .split { grid-template-columns:minmax(0,1fr); } }

.weekgrid { display:grid; gap:10px; grid-template-columns:repeat(7,minmax(0,1fr)); align-items:start; }
@media (max-width:1080px){ .weekgrid { grid-template-columns:repeat(4,minmax(0,1fr)); } }
@media (max-width:760px){ .weekgrid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:480px){ .weekgrid { grid-template-columns:1fr; } }

.card {
  background:${T.panel}; border:1px solid ${T.line}; border-radius:16px;
  transition:border-color .18s ease, background .18s ease;
}
.card-lift:hover { border-color:#31405f; background:${T.panelHi}; }
.num { font-variant-numeric:tabular-nums; font-feature-settings:"tnum"; }

.scroll-x { overflow-x:auto; scrollbar-width:thin; scrollbar-color:#2a3752 transparent; -webkit-overflow-scrolling:touch; }
.scroll-x::-webkit-scrollbar { height:6px; }
.scroll-x::-webkit-scrollbar-thumb { background:#2a3752; border-radius:99px; }
.scroll-x::-webkit-scrollbar-track { background:transparent; }
.no-bar::-webkit-scrollbar { display:none; }
.no-bar { scrollbar-width:none; }

.tap { cursor:pointer; border:none; background:none; padding:0; color:inherit; }

/* ── Primary navigation ──────────────────────────────────────────────────
   Desktop: a row beneath the header. Phone: pinned to the bottom edge,
   inside thumb reach, the way a native app does it.

   The nav is a SIBLING of the blurred header bar, never a child: an ancestor
   with backdrop-filter becomes the containing block for position:fixed, so a
   fixed bar nested inside the header would anchor to the header instead of
   the viewport. Its own backdrop-filter is fine — that only affects its
   descendants.                                                              */
.chrome { position:sticky; top:0; z-index:30; }
.chrome-bar {
  background:${T.bgSoft}f2; backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);
  border-bottom:1px solid ${T.line};
  padding-top:env(safe-area-inset-top, 0px);   /* home-screen app: clear the status bar */
}
.chrome-inner { display:flex; align-items:center; gap:14px; padding-top:13px; padding-bottom:13px; flex-wrap:nowrap; }
.race-line { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

.mainnav { background:${T.bgSoft}f2; border-bottom:1px solid ${T.line}; }
.mainnav-inner { display:flex; gap:2px; }
.navbtn {
  position:relative; display:flex; align-items:center; gap:7px;
  padding:10px 15px 11px; font-size:12.5px; font-weight:700;
  color:${T.ink3}; white-space:nowrap; cursor:pointer;
  transition:color .16s ease;
}
.navbtn.is-active { color:${T.ink}; }
.navicon { font-size:11px; opacity:.6; transition:opacity .16s ease, color .16s ease; }
.navbtn.is-active .navicon { opacity:1; color:${T.accent}; }
.navdot { position:absolute; left:12px; right:12px; bottom:0; height:2px; background:${T.accent}; border-radius:2px 2px 0 0; }

.main-pad { padding-top:22px; padding-bottom:72px; }
.foot-pad { padding-bottom:34px; }

@media (max-width:760px) {
  /* the race name is fixed knowledge; the countdown and target are the live
     part, and dropping the name keeps the whole header on one line */
  .race-name { display:none; }
  .chrome-inner { gap:10px; }
  .mainnav {
    position:fixed; left:0; right:0; bottom:0; top:auto; z-index:60;
    background:${T.bgSoft}fa; backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
    border-top:1px solid ${T.line}; border-bottom:none;
    box-shadow:0 -10px 28px rgba(0,0,0,.42);
    padding-bottom:env(safe-area-inset-bottom, 0px);
  }
  /* full-bleed grid: four equal targets, no .wrap gutter */
  .mainnav-inner { display:grid; grid-template-columns:repeat(4,1fr); gap:0; padding-left:0; padding-right:0; max-width:none; }
  .navbtn {
    flex-direction:column; justify-content:center; gap:4px;
    padding:8px 4px 7px; min-height:54px;
    font-size:10.5px; letter-spacing:.03em;
  }
  .navicon { font-size:18px; }
  /* active marker moves to the top edge, where the bar meets the content */
  .navdot { top:0; bottom:auto; left:26%; right:26%; border-radius:0 0 2px 2px; }
  /* keep content clear of the bar */
  .main-pad { padding-bottom:22px; }
  .foot-pad { padding-bottom:calc(78px + env(safe-area-inset-bottom, 0px)); }
}
.clamp2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.clamp3 { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
.narrow { max-width:640px; margin-left:auto; margin-right:auto; }
.navbtn { text-decoration:none; }
.logbtn { flex-shrink:0; align-self:center; padding:8px 14px; border-radius:10px; font-size:12.5px; font-weight:800;
  color:#fff; background:${T.accent}; text-decoration:none; }
.fold { display:flex; align-items:center; gap:12px; width:100%; padding:13px 14px; border-radius:12px; cursor:pointer;
  background:${T.panel}; border:1px solid ${T.line}; text-align:left; }
.fade { animation:fadeUp .3s cubic-bezier(.2,.7,.3,1) both; }
@keyframes fadeUp { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:none; } }
@keyframes breathe { 0%,100% { opacity:1; } 50% { opacity:.3; } }
.live { animation:breathe 2.6s ease-in-out infinite; }
@media (prefers-reduced-motion:reduce) { .fade, .live { animation:none; } }
`;

function GlobalStyle() {
  return <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />;
}

/* ── tiny helpers ────────────────────────────────────────────────────────── */
let _uid = 0;
function useUid(prefix) {
  const r = useRef(null);
  if (r.current === null) r.current = `${prefix}${++_uid}`;
  return r.current;
}

// mm:ss is right for a split; anything past an hour needs h:mm:ss.
const fmtHMS = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.round(s % 60);
  return h > 0 ? `${h}:${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}` : fmtMMSS(s);
};
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmtISO = (s) => { const p = String(s).split("-"); return `${MON[+p[1]-1]} ${+p[2]}`; };
const fmtMin = (m) => `${Math.floor(m/60)}h${String(Math.round(m%60)).padStart(2,"0")}m`;
const pct = (n, d) => (d > 0 ? (n / d) * 100 : 0);
const TONE = { ok:T.ok, warn:T.warn, bad:T.bad, info:T.info, accent:T.accent, mute:T.ink3, ink:T.ink };
const TONE_BG = { ok:T.okBg, warn:T.warnBg, bad:T.badBg, info:T.infoBg, accent:T.accentBg, mute:"rgba(255,255,255,0.03)", ink:"rgba(255,255,255,0.03)" };
const avgOf = (arr) => {
  const v = arr.filter(x => x != null && !isNaN(x));
  return v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length) : "—";
};
const toneOf = (v, good, warn) => (v >= good ? "ok" : v >= warn ? "warn" : "bad");

/* ── primitives ──────────────────────────────────────────────────────────── */
function Card({ children, pad = 16, style, lift = true, className = "" }) {
  return (
    <div className={`card ${lift ? "card-lift" : ""} ${className}`} style={{ padding:pad, ...style }}>
      {children}
    </div>
  );
}

// Section heading: small caps label + optional right-hand slot.
function Sec({ title, sub, right, children, style }) {
  return (
    <section style={{ marginBottom:22, ...style }}>
      {(title || right) && (
        <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between", gap:12, marginBottom:10, flexWrap:"wrap" }}>
          <div>
            <h2 style={{ margin:0, fontSize:11, fontWeight:800, letterSpacing:"0.14em", textTransform:"uppercase", color:T.ink2 }}>{title}</h2>
            {sub && <div style={{ fontSize:11.5, color:T.ink3, marginTop:3 }}>{sub}</div>}
          </div>
          {right && <div style={{ fontSize:11, color:T.ink3 }}>{right}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

// The workhorse metric tile. Tone colours the VALUE only — the tile itself
// stays neutral, which is what stops the old rainbow-card effect.
function Stat({ label, value, unit, sub, tone = "ink", accentBar = false, pad = 14 }) {
  const c = TONE[tone] || T.ink;
  return (
    <Card pad={pad} style={{ position:"relative", overflow:"hidden", minWidth:0 }}>
      {accentBar && <div style={{ position:"absolute", left:0, top:0, bottom:0, width:3, background:c, opacity:0.8 }} />}
      <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.12em", textTransform:"uppercase", color:T.ink3 }}>{label}</div>
      <div className="num" style={{ fontSize:23, fontWeight:800, color:c, lineHeight:1.15, marginTop:5, letterSpacing:"-0.02em", wordBreak:"break-word" }}>
        {value}{unit && <span style={{ fontSize:12, fontWeight:600, color:T.ink3, marginLeft:4 }}>{unit}</span>}
      </div>
      {sub && <div style={{ fontSize:10.5, color:T.ink3, marginTop:4, lineHeight:1.45 }}>{sub}</div>}
    </Card>
  );
}

function Chip({ children, tone = "mute", active = false, onClick, title }) {
  const c = TONE[tone] || T.ink3;
  return (
    <button className="tap" onClick={onClick} title={title} style={{
      padding:"6px 12px", borderRadius:99, fontSize:11, fontWeight:700, whiteSpace:"nowrap",
      border:`1px solid ${active ? c : T.line}`,
      background: active ? TONE_BG[tone] || T.accentBg : "transparent",
      color: active ? c : T.ink3,
      cursor: onClick ? "pointer" : "default",
      transition:"all .16s ease",
    }}>{children}</button>
  );
}

function Tag({ children, tone = "mute" }) {
  const c = TONE[tone] || T.ink3;
  return (
    <span style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.08em", textTransform:"uppercase",
      color:c, background:TONE_BG[tone], border:`1px solid ${c}33`, padding:"2px 7px", borderRadius:5, whiteSpace:"nowrap" }}>
      {children}
    </span>
  );
}

// Horizontal bar used for splits, load, zones.
function Bar({ value, tone = "accent", height = 10, track = T.lineDim, radius = 99, children }) {
  const c = TONE[tone] || T.accent;
  return (
    <div style={{ flex:1, background:track, borderRadius:radius, height, overflow:"hidden", position:"relative", minWidth:20 }}>
      <div style={{ height:"100%", width:`${Math.max(0, Math.min(100, value))}%`, background:c, borderRadius:radius,
                    transition:"width .5s cubic-bezier(.2,.7,.3,1)", display:"flex", alignItems:"center", gap:2, paddingLeft:4 }}>
        {children}
      </div>
    </div>
  );
}

/* ── Ring gauge — the readiness centrepiece ──────────────────────────────── */
function Ring({ value, max = 10, size = 132, stroke = 10, tone = "ok", label, sub }) {
  const c = TONE[tone] || T.ok;
  const uid = useUid("ring");
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const frac = Math.max(0, Math.min(1, value / max));
  return (
    <div style={{ position:"relative", width:size, height:size, flexShrink:0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display:"block", transform:"rotate(-90deg)" }}>
        <defs>
          <linearGradient id={uid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c} stopOpacity="0.55" />
            <stop offset="100%" stopColor={c} stopOpacity="1" />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.lineDim} strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={`url(#${uid})`} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={`${circ*frac} ${circ}`}
          style={{ transition:"stroke-dasharray .8s cubic-bezier(.2,.7,.3,1)" }} />
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
        <div className="num" style={{ fontSize:size*0.33, fontWeight:800, color:c, lineHeight:1, letterSpacing:"-0.03em" }}>{value}</div>
        {label && <div style={{ fontSize:9.5, color:T.ink3, letterSpacing:"0.1em", marginTop:2 }}>{label}</div>}
        {sub && <div style={{ fontSize:9, color:T.ink3, marginTop:1 }}>{sub}</div>}
      </div>
    </div>
  );
}

// Catmull-Rom → cubic bezier. Passes through every point without the flat
// shelves the quadratic Q…T shorthand leaves between them.
function smoothPath(pts) {
  if (!pts.length) return "";
  if (pts.length < 3) return pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  let d = `M ${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

/* ── Sparkline ────────────────────────────────────────────────────────────
   The plot area is an SVG stretched to fill its box (preserveAspectRatio
   "none"), so the chart is as tall as the CSS says at every screen width —
   a fixed-aspect viewBox collapsed to an unreadable 20px sliver on a phone.
   Stroke width is held with vectorEffect, and every label is real HTML so
   nothing gets horizontally stretched with the geometry.
   ───────────────────────────────────────────────────────────────────────── */
function Sparkline({ data, color = T.accent, height = 110, area = true, fmt, showAxis = true }) {
  const uid = useUid("spark");
  if (!data || data.length < 2) return null;
  const entries = data.map(d => {
    if (Array.isArray(d)) return { date:d[0], val:d[1] };
    if (d.bf !== undefined) return { date:d.date, val:d.bf };
    return { date:d.date, val:d.val };
  }).filter(e => e.val != null && !isNaN(e.val));
  if (entries.length < 2) return null;

  const vals = entries.map(e => e.val);
  const min = Math.min(...vals), max = Math.max(...vals), range = max - min || 1;
  const W = 1000, H = 100, padT = 6, padB = 6;
  const innerH = H - padT - padB;
  const xAt = i => (i / (entries.length - 1)) * W;
  const yAt = v => padT + innerH - ((v - min) / range) * innerH;

  const pts = entries.map((e, i) => [xAt(i), yAt(e.val)]);
  const path = smoothPath(pts);
  const areaPath = `${path} L ${W},${H} L 0,${H} Z`;
  const last = entries.length - 1;
  const labelIdx = entries.length <= 3 ? entries.map((_, i) => i) : [0, Math.floor(entries.length / 2), last];
  const fv = fmt || (v => v);
  const lastTopPct = (yAt(entries[last].val) / H) * 100;

  return (
    <div style={{ width:"100%" }}>
      <div style={{ position:"relative", height, paddingRight: showAxis ? 34 : 0 }}>
        <div style={{ position:"relative", height:"100%" }}>
          <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
            style={{ display:"block", overflow:"visible" }}>
            <defs>
              <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity="0.30" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" x2={W} y1={padT} y2={padT} stroke={T.lineDim} strokeDasharray="4,5" vectorEffect="non-scaling-stroke" />
            <line x1="0" x2={W} y1={H - padB} y2={H - padB} stroke={T.lineDim} strokeDasharray="4,5" vectorEffect="non-scaling-stroke" />
            {area && <path d={areaPath} fill={`url(#${uid})`} />}
            <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"
              vectorEffect="non-scaling-stroke" />
          </svg>
          {/* end marker as HTML so the "none" scaling can't turn it into an ellipse */}
          <div style={{ position:"absolute", right:0, top:`${lastTopPct}%`, width:7, height:7, marginTop:-3.5, marginRight:-3.5,
            borderRadius:"50%", background:color, boxShadow:`0 0 0 2px ${T.panel}` }} />
        </div>
        {showAxis && (
          <div className="num" style={{ position:"absolute", right:0, top:0, bottom:0, width:32,
            display:"flex", flexDirection:"column", justifyContent:"space-between", fontSize:9.5, color:T.ink3, paddingLeft:5 }}>
            <span>{fv(max)}</span><span>{fv(min)}</span>
          </div>
        )}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", marginTop:5, paddingRight: showAxis ? 34 : 0,
        fontSize:9.5, color:T.ink3 }}>
        {labelIdx.map((i, k) => (
          <span key={i} className="num" style={{ textAlign: k === 0 ? "left" : k === labelIdx.length - 1 ? "right" : "center" }}>
            {fmtISO(entries[i].date)}
          </span>
        ))}
      </div>
    </div>
  );
}

// Note / callout line. Left rule instead of a filled pastel box.
function Note({ children, tone = "mute", icon }) {
  const c = TONE[tone] || T.ink3;
  return (
    <div style={{ display:"flex", gap:9, padding:"9px 12px", background:TONE_BG[tone], borderLeft:`2px solid ${c}`,
                  borderRadius:"0 8px 8px 0", fontSize:12, color:T.ink2, lineHeight:1.55, marginBottom:6 }}>
      {icon && <span style={{ flexShrink:0 }}>{icon}</span>}
      <span style={{ minWidth:0 }}>{children}</span>
    </div>
  );
}

function Empty({ children }) {
  return <div style={{ padding:"28px 14px", textAlign:"center", color:T.ink3, fontSize:12 }}>{children}</div>;
}

// HRV baseline (rolling weekly average). Rewritten by update.py — keep this
// declaration on one line and in this exact shape.
const hrvBaseline = 60; // updated 2026-12-05

/* ═══════════════════════════════════════════════════════════════════════════
   SESSION ANALYSIS — derived, never hardcoded.
   Every tile reads a real CSV column and is dropped when that column is empty,
   so the panel can't drift into quoting numbers from a session months old.
   ═══════════════════════════════════════════════════════════════════════════ */
function sessionMetrics(a) {
  if (!a) return [];
  const n = k => parseNum(a[k]);
  const out = [];
  const push = (label, value, note, tone) => out.push({ label, value, note, tone });

  push("Duration", fmtDur(shownDur(a)),
       officialDur(a) ? `official finish · watch recorded ${fmtDur(a._dur)}`
                      : a._dist > 0 ? `${a._dist.toFixed(2)} km covered` : "total session", "ink");
  if (a._avgHR > 0) {
    const t = a._avgHR > 167 ? "bad" : a._avgHR > 146 ? "warn" : "ok";
    push("Avg HR", `${a._avgHR}`, `bpm · zone ${a._avgHR > 167 ? "E" : a._avgHR > 146 ? "D" : a._avgHR > 132 ? "C" : a._avgHR > 115 ? "B" : "A"}`, t);
  }
  if (n("Max HR")) push("Max HR", `${n("Max HR")}`, `bpm · ${Math.round(n("Max HR")/177*100)}% of ceiling`, "ink");
  if (n("Aerobic TE")) {
    const te = n("Aerobic TE");
    push("Aerobic TE", te.toFixed(1), te >= 4 ? "high — needs recovery" : te >= 3 ? "maintaining/improving" : "easy stimulus", te >= 4 ? "warn" : "ok");
  }
  const gct = n("Avg Ground Contact Time");
  if (gct) push("GCT", `${Math.round(gct)}`, gct < 380 ? "ms · under race target ✓" : "ms · target <380 at race pace", gct < 380 ? "ok" : "warn");
  const vr = n("Avg Vertical Ratio");
  if (vr) push("Vert ratio", `${vr}`, vr < 9 ? "% · efficient ✓" : "% · lean forward, drive hips", vr < 9 ? "ok" : "warn");
  const bal = a["Avg GCT Balance"];
  if (bal && bal !== "--") {
    const l = parseFloat(String(bal).replace(",", "."));
    const off = Math.abs(l - 50) > 2;
    push("GCT balance", bal, off ? "asymmetric — monitor" : "balanced ✓", off ? "warn" : "ok");
  }
  const np = n("Normalized Power® (NP®)");
  if (np) push("Norm power", `${Math.round(np)}`, "W · running power output", "ink");
  const resp = n("Avg Resp");
  if (resp) push("Avg resp", `${resp}`, n("Max Resp") ? `br/min · peak ${n("Max Resp")}` : "br/min", "ink");
  const bb = n("Body Battery Drain");
  if (bb) push("Body battery", `−${Math.round(bb)}`, bb < 20 ? "light drain — well paced ✓" : "significant drain", bb < 20 ? "ok" : "warn");
  const speed = a["Avg Speed"];
  if (speed && speed !== "--" && isRun(a)) push("Avg pace", speedToPace(speed).replace("/km",""), "min/km", "ink");
  return out;
}

/* ── coaching notes, generated from the actual data in view ──────────────── */
const ADJ_TONE = { ease:"warn", trim:"warn", drop:"bad", add:"ok" };

function AdjTag({ adj }) {
  if (!adj) return null;
  return <Tag tone={ADJ_TONE[adj.kind] || "warn"}>{adj.label}</Tag>;
}

/* Which logger tile a plan line belongs to, so its Log button opens the right
   form. Null = no obvious match; the button then opens the logger's home. */
function logKeyFor(s) {
  const t = String(s.text || "");
  if (s.type === "tennis" || /tennis/i.test(t)) return "tennis";
  if (/\bski\b/i.test(t)) return "skierg";
  if (/\brow\b/i.test(t)) return "row";
  if (/hyrox|circle|circuit|roxzone/i.test(t)) return "circuit";
  if (/strength|gym|lift|sled|lunge|wall ball/i.test(t)) return "strength";
  if (/treadmill/i.test(t)) return "treadmill";
  if (/run|jog|\bkm\b/i.test(t)) return "running";
  return null;
}

/* What the phone logger already holds for today. Same origin, so the logger's
   localStorage is readable here: a session saved in the gym ticks its line at
   once instead of waiting for Garmin to sync and the site to redeploy. */
function loggedToday() {
  const keys = new Set();
  try {
    const db = JSON.parse(localStorage.getItem("simaslog.v1")) || {};
    const today = new Date().toLocaleDateString("sv-SE");
    Object.values(db.entries || {}).forEach(e => {
      const s = e.session;
      if (!s || e.sync === "draft" || !String(s.start || "").startsWith(today)) return;
      const m = s.erg?.machine;
      keys.add(s.kind === "erg" ? (m === "SkiErg" ? "skierg" : m === "Row" ? "row" : m === "Treadmill" ? "treadmill" : "bike")
        : s.kind === "run" ? "running" : s.kind === "hyrox" ? "circuit" : s.kind);
    });
  } catch { /* private mode, or the logger has never been opened */ }
  return keys;
}

/* One line of the prescription: a status mark, what to do, and nothing else.
   The reason, the adjustment detail and the matched activity sit behind a tap.
   Older blocks carry paragraph-long lines; those are clamped to two lines here
   so no amount of written text can take over the screen again. */
function PlanLine({ s, size = "full", day, logged }) {
  const [open, setOpen] = useState(false);
  const tight = size === "tight";
  const st = SS[s.type] || SS.plan;
  const done = s._status === "done", adj = s._adj;
  const missed = s._status === "missed" && !s._open;
  const viaLog = !done && logged;
  const tone = done ? "ok" : viaLog ? "info" : adj ? (ADJ_TONE[adj.kind] || "warn") : null;
  const more = !!(s.why || adj || (done && s._doneWith) || String(s.text || "").length > 70);
  const quiet = s.type === "rest" || isInfoLine(s);
  const mark = done || viaLog ? "✓" : quiet ? "–" : "○";

  return (
    <div onClick={more ? () => setOpen(o => !o) : undefined}
      style={{ display:"flex", gap: tight ? 9 : 11, alignItems:"flex-start",
        padding: tight ? "8px 0" : "12px 14px", marginBottom: tight ? 0 : 8,
        background: tight ? "transparent" : tone ? TONE_BG[tone] : st.bg,
        border: tight ? "none" : `1px solid ${tone ? `${TONE[tone]}44` : st.border}`,
        borderRadius:12, opacity: missed ? 0.45 : 1, cursor: more ? "pointer" : "default" }}>
      <span style={{ width:18, flexShrink:0, textAlign:"center", fontSize: tight ? 13 : 15, fontWeight:800, lineHeight:1.4,
        color: tone ? TONE[tone] : st.dot }}>{mark}</span>
      <div style={{ minWidth:0, flex:1 }}>
        <div className={open ? "" : "clamp2"} style={{ fontSize: tight ? 12.5 : 14.5, fontWeight:600, lineHeight:1.4,
          color: done ? T.ink2 : quiet ? T.ink3 : T.ink, overflowWrap:"anywhere",
          textDecoration: missed ? "line-through" : "none" }}>
          {s.text}
        </div>
        {(adj || s.cal || viaLog || (done && s._doneOn)) && (
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:5 }}>
            {adj && <AdjTag adj={adj} />}
            {viaLog && <Tag tone="info">LOGGED · WAITING FOR GARMIN</Tag>}
            {done && s._doneOn && <Tag tone="ok">DONE {fmtISO(s._doneOn).toUpperCase()}</Tag>}
            {s.cal && !adj && <Tag tone="info">CALENDAR</Tag>}
          </div>
        )}
        {open && (
          <div style={{ fontSize:12, color:T.ink2, lineHeight:1.55, marginTop:6 }}>
            {adj && <div>{adj.detail} <span style={{ color:T.ink3 }}>({adj.why})</span></div>}
            {s.why && <div style={{ marginTop: adj ? 4 : 0 }}>{s.why}</div>}
            {done && s._doneWith && (
              <div className="num" style={{ color:T.ink3, marginTop:4 }}>
                {s._doneWith.Title || s._doneWith["Activity Type"]} · {fmtDur(shownDur(s._doneWith))}
                {s._doneWith._avgHR > 0 ? ` · ♥${s._doneWith._avgHR}` : ""}
              </div>
            )}
          </div>
        )}
      </div>
      {day && <span style={{ fontSize:10, fontWeight:800, letterSpacing:"0.08em", color:T.ink3, paddingTop:3, flexShrink:0 }}>{day}</span>}
      {!tight && !done && !viaLog && !quiet && (
        <a href={`/log/${logKeyFor(s) ? `?new=${logKeyFor(s)}` : ""}`} onClick={e => e.stopPropagation()} className="logbtn">Log</a>
      )}
      {more && tight && !day && <span style={{ color:T.ink3, fontSize:11, paddingTop:2 }}>{open ? "▴" : "▾"}</span>}
    </div>
  );
}

/* Something he did that no line asked for. It is simply training: one row,
   no label telling him it was off-plan — the load bar already counts it. */
function DoneLine({ a, tight }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap: tight ? 9 : 11, padding: tight ? "6px 0" : "9px 14px", marginBottom: tight ? 0 : 8,
      background: tight ? "transparent" : T.panel, border: tight ? "none" : `1px solid ${T.line}`, borderRadius:12 }}>
      <span style={{ width:18, textAlign:"center", fontSize: tight ? 13 : 15, flexShrink:0 }}>{getEmoji(a)}</span>
      <div style={{ minWidth:0, flex:1, fontSize: tight ? 12 : 13, fontWeight:600, color:T.ink2,
        overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{a.Title || a["Activity Type"]}</div>
      <span className="num" style={{ fontSize:11, color:T.ink3, flexShrink:0 }}>
        {fmtDur(shownDur(a))}{a._avgHR > 0 ? ` · ♥${a._avgHR}` : ""}
      </span>
    </div>
  );
}

/* A one-line row that opens to the full panel. Everything that used to sit
   open on Today and push the plan off the first screen lives in one of these. */
function Fold({ title, summary, tone = "ink2", children, startOpen = false }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <div style={{ marginBottom:10 }}>
      <button className="tap fold" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span style={{ fontSize:10.5, fontWeight:800, letterSpacing:"0.12em", color:T.ink3, flexShrink:0 }}>{title}</span>
        <span className="num" style={{ flex:1, minWidth:0, textAlign:"right", fontSize:12.5, fontWeight:600, color:TONE[tone] || T.ink2,
          overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{summary}</span>
        <span style={{ color:T.ink3, fontSize:11, flexShrink:0 }}>{open ? "▴" : "▾"}</span>
      </button>
      {open && <div className="fade" style={{ marginTop:8 }}>{children}</div>}
    </div>
  );
}

/* The week as a checklist. The sessions the block asks for are things to get
   done this week, on whatever day they land — which is how he actually trains.
   Rest days, notes and court time are not on it. */
function weekChecklist(plan) {
  const wk = plan.weeks.find(w => w.days.some(d => d.date === TODAY));
  if (!wk) return [];
  return wk.days.flatMap(d => d.sessions
    .filter(s => !isRestSession(s) && !isInfoLine(s) && s.type !== "tennis")
    .map(s => ({ s, day: d })));
}

/* The week's load budget: what the block asked for, what is banked, and where
   the week lands if the rest of it is trained as it now reads. */
function WeekGovernor({ governor }) {
  if (!governor || governor.target.hi <= 0) return null;
  const { target, doneTrimp, projected } = governor;
  const max = Math.max(target.hi, projected, doneTrimp) * 1.08 || 1;
  const p = (v) => Math.min(100, (v / max) * 100);
  const tone = projected > target.hi ? "warn" : projected < target.lo ? "info" : "ok";
  const verdict = projected > target.hi ? "heading over" : projected < target.lo ? "heading under" : "on track";

  return (
    <div style={{ marginTop:12 }}>
      <div style={{ position:"relative" }}>
        {/* target band sits behind the fill so the bar length still reads as the value */}
        <div style={{ position:"absolute", left:`${p(target.lo)}%`, width:`${p(target.hi) - p(target.lo)}%`,
          top:-3, bottom:-3, background:"rgba(139,92,246,0.16)", border:`1px solid ${T.accent}44`,
          borderRadius:4, pointerEvents:"none" }} />
        <Bar value={p(doneTrimp)} tone={tone} height={10} />
        <div title={`projected ${projected}`} style={{ position:"absolute", left:`${p(projected)}%`, top:-4,
          width:2, height:18, background:T.ink, borderRadius:1 }} />
      </div>
      <div className="num" style={{ display:"flex", justifyContent:"space-between", gap:8, fontSize:11, color:T.ink3, marginTop:8 }}>
        <span>Load <strong style={{ color:T.ink }}>{doneTrimp}</strong> of {target.lo}–{target.hi}</span>
        <span style={{ color:TONE[tone], fontWeight:700 }}>{verdict} · {projected}</span>
      </div>
    </div>
  );
}

/* The audit trail. Without this the plan just silently changes underneath him,
   which is exactly the failure mode that makes an athlete stop trusting it. */
function PlanAdjustments({ plan }) {
  const { adjustments, signals } = plan;
  const drivers = [];
  if (signals.easeHard) drivers.push({ tone:"warn", text:`Intensity capped today — ${signals.easeWhy}.` });
  if (signals.scaleWhy) drivers.push({ tone: signals.scale < 1 ? "warn" : "ok", text:`Volume scaled ${signals.scale < 1 ? "down" : "up"} — ${signals.scaleWhy}.` });
  if (signals.forceRest) drivers.push({ tone:"bad", text:`${signals.daysSinceRest} days without a rest day. The next light day is now a recovery day.` });
  if (signals.consecutiveHard >= 2) drivers.push({ tone:"warn", text:`${signals.consecutiveHard} hard days back to back going into today.` });
  if (!drivers.length) drivers.push({ tone:"ok", text:"Load, readiness and the week's budget all agree with the plan as written. Nothing changed." });

  return (
    <Sec>
      <Card pad={13}>
        {drivers.map((d, i) => <Note key={i} tone={d.tone}>{d.text}</Note>)}
        {adjustments.length > 0 && (
          <div style={{ marginTop:10, paddingTop:10, borderTop:`1px solid ${T.lineDim}` }}>
            {adjustments.slice(0, 6).map((a, i) => (
              <div key={i} style={{ display:"flex", gap:9, padding:"6px 0",
                borderBottom: i < Math.min(5, adjustments.length - 1) ? `1px solid ${T.lineDim}` : "none" }}>
                <div className="num" style={{ minWidth:44, fontSize:10, color:T.ink3, paddingTop:2 }}>{fmtISO(a.date)}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:11.5, color:TONE[ADJ_TONE[a.kind] || "warn"], fontWeight:600 }}>{a.label}</div>
                  <div style={{ fontSize:10.5, color:T.ink3, lineHeight:1.5 }}>{a.why}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ fontSize:10.5, color:T.ink3, marginTop:8, lineHeight:1.5 }}>
          The written block stays as authored. This layer reconciles it with what was actually
          trained, every time the page loads.
        </div>
      </Card>
    </Sec>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TODAY
   ═══════════════════════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════════════════════
   FUEL — how much to eat today, from the training actually in front of him.

   Carbohydrate is set by load, following the sports-nutrition bands (IOC /
   ACSM: 3–5 g/kg light, 5–7 moderate ~1h, 6–10 high 1–3h, 8–12 very high).
   Load is TRIMP — the same number the plan and the load charts use — as
   measured for work already done and as estimated for sessions still to come,
   so an unplanned session raises the target the moment Garmin syncs it.
   The line runs along the lower half of each band, because the other goal is
   staying lean: fuel the work, don't bank carbohydrate for work that isn't
   coming.

   Protein is his fixed number. Fat is the lever for leanness — it carries
   no training job, so it absorbs the energy correction instead of the carbs.
   Every number is derived from the current sync; nothing here is hardcoded
   about a particular day.
   ═══════════════════════════════════════════════════════════════════════════ */
const FUEL = {
  // Protein for muscle gain flattens at ~1.6 g/kg on average (Morton 2018 meta-analysis,
  // breakpoint 1.62, upper 95% CI 2.2). 1.8 sits above the average breakpoint with room for
  // endurance volume, without crowding out carbs. 1.8 × 76 kg ≈ 137 g; was a flat 160.
  proteinGkg: 1.8,
  carbRest: 3.0,          // g/kg on a day with no training
  // g/kg per TRIMP, in two slopes. Easy volume (Z2, tennis, short ergs: 50–80
  // TRIMP) barely dents glycogen, so it gets a shallow slope; above the knee
  // the slope steepens to the old high-end pricing.
  //   60 → 3.6, 80 → 3.8, 130 (1h Hyrox) → 5.1, 160 → 5.8, 200 → 6.8, 250 → 8.1.
  // (A single 0.02 slope put easy days at 4.0–4.6 g/kg; a steeper one
  // overpriced short hard sessions — 0.03 put a 45-min erg benchmark at 8.)
  carbPerTrimpLow: 0.01,
  carbKneeTrimp: 80,
  carbPerTrimpHigh: 0.025,
  carbMax: 10,            // g/kg ceiling
  hardTrimp: 55,          // same line adaptPlan draws for a hard day
  preloadGkg: 0.5,        // extra g/kg the day before a hard session
  // "Hard" for the preload is a genuine quality session — one that is long
  // (single-session TRIMP) or run at threshold-ish HR — not hardTrimp (55),
  // which an easy Z2 run or a normal tennis hit already clears.
  preloadTrimp: 100,
  preloadHr: 150,
  // Carb burn (g/min) from average HR: a floor for easy/intermittent work,
  // rising ~2 g/min per 60 bpm. Z2 (138) ≈ 74 g/h, 165 bpm ≈ 127 g/h.
  // Calibrated so 45–60 min easy ≈ 3.7–4.0 g/kg and a 70-min quality
  // session ≈ 4.9+ g/kg (before the extras that usually ride along).
  glycoBase: 0.3, glycoHr0: 110, glycoSlope: 0.033, glycoMin: 0.5, glycoMax: 3.0,
  fatGkg: 1.0,            // g/kg baseline fat
  fatFloorGkg: 0.8,       // never below — hormones, not a lever past here
  historyDays: 3,         // days shown in the carbs-vs-burn chart
  carryDays: 1,           // days the carry-over looks back: muscle glycogen turns over in ~24–48 h,
                          // so a shortfall older than yesterday has already been refilled (or isn't coming back)
  carryShare: 0.5,        // share of a past gap paid back today
  carryUpMax: 0.75,       // g/kg: most a shortfall can add
  carryDownMax: 0.5,      // g/kg: most a surplus can take away
};

const carbGkgFor = (trimp, preload = false) => {
  const t = Math.max(0, trimp), k = FUEL.carbKneeTrimp;
  const perTrimp = FUEL.carbPerTrimpLow * Math.min(t, k) + FUEL.carbPerTrimpHigh * Math.max(0, t - k);
  return Math.min(FUEL.carbMax, FUEL.carbRest + perTrimp) + (preload ? FUEL.preloadGkg : 0);
};

// Estimated muscle-carbohydrate burned by one recorded activity, grams.
const glycogenUsed = (a) => {
  if (!(a._avgHR > 0) || !(a._dur > 0)) return 0;
  const rate = Math.min(FUEL.glycoMax, Math.max(FUEL.glycoMin,
    FUEL.glycoBase + FUEL.glycoSlope * (a._avgHR - FUEL.glycoHr0)));
  return rate * a._dur / 60;
};

// Least-squares slope of weigh-ins over the last `days`, in kg per week.
function weightTrend(weights, date, days = 21) {
  const t0 = new Date(date).getTime();
  const pts = weights
    .map(([d, kg]) => [(new Date(d).getTime() - t0) / 86400000, kg])
    .filter(([x]) => x <= 0 && x >= -days);
  if (pts.length < 3) return null;
  const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
  const sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
  if (!sxx) return null;
  return (pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / sxx) * 7;
}

function fuelPlan({ ana, plan, health, date }) {
  const weights = health.weight || [];
  const kg = weights.length ? weights[weights.length - 1][1] : 75;
  const nutrition = health.nutrition || [];
  const eatenOn = (d) => nutrition.find(r => r.date === d) || null;
  const shift = (d, n) => { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

  const acts = (d) => ana.enriched.filter(a => a._date === d);
  const doneTrimp = (d) => acts(d).reduce((s, a) => s + a._trimp, 0);
  const planDay = (d) => plan.weeks.flatMap(w => w.days).find(x => x.date === d) || null;
  // What is still to come on a day: sessions not done, not dropped, eased
  // ones priced at Z2 — the same pricing the week governor uses.
  const remainingSessions = (d) => (planDay(d)?.sessions || []).filter(s =>
    s._status !== "done" && s._status !== "missed" && s._adj?.kind !== "drop" &&
    !isRestSession(s) && !isInfoLine(s) && estTrimp(s, plan.model) > 0);
  const priceOf = (s) => (s._adj?.kind === "ease" ? estTrimp(s, plan.model, Z2_HR) : estTrimp(s, plan.model));
  const plannedTrimp = (d) => (planDay(d)?.sessions || [])
    .filter(s => s._adj?.kind !== "drop" && !isRestSession(s) && !isInfoLine(s))
    .reduce((s, sn) => s + priceOf(sn), 0);

  // ── today ────────────────────────────────────────────────────────────────
  const done = doneTrimp(date);
  const upcoming = remainingSessions(date);
  const toCome = upcoming.reduce((s, sn) => s + priceOf(sn), 0);
  const load = done + toCome;
  const tomorrow = plannedTrimp(shift(date, 1));
  // An eased session is priced at Z2 by the week governor — it is not a quality session any
  // more, whatever its text says, so it must not trigger the preload either.
  const isQuality = (sn) => priceOf(sn) >= FUEL.preloadTrimp ||
    (sn._adj?.kind === "ease" ? Z2_HR : planIntensity(sn, plan.model)) >= FUEL.preloadHr;
  const tomorrowHard = (planDay(shift(date, 1))?.sessions || [])
    .some(sn => sn._adj?.kind !== "drop" && !isRestSession(sn) && !isInfoLine(sn) && isQuality(sn));
  const asPlanned = plannedTrimp(date);

  // ── the last few days: did he eat the carbs those days' work needed? ─────
  // Only days with a diary count. An unlogged day is unknown, not zero —
  // counting it as zero would read every forgotten log as a huge shortfall.
  const history = [];
  for (let i = FUEL.historyDays; i >= 1; i--) {
    const d = shift(date, -i);
    const t = doneTrimp(d);
    // Owed = the rest-day floor plus the carbohydrate that day's work actually
    // burned. No preload (that is a plan for tomorrow, not a debt) and no
    // comparison against an earlier target, so an inflated target can't make
    // a permanent "undereating" signal.
    const used = acts(d).reduce((sum, a) => sum + glycogenUsed(a), 0);
    const need = Math.round(FUEL.carbRest * kg + used);
    const row = eatenOn(d);
    history.push({ date: d, trimp: Math.round(t), need, ate: row ? row.carbs : null, kcal: row ? row.kcal : null });
  }
  // The chart shows historyDays; only the most recent carryDays feed the carry-over.
  const logged = history.slice(-FUEL.carryDays).filter(h => h.ate != null);
  const gap = logged.reduce((s, h) => s + (h.ate - h.need), 0);       // + over, − under
  const carry = gap < 0
    ? Math.min(FUEL.carryUpMax * kg, -gap * FUEL.carryShare)
    : -Math.min(FUEL.carryDownMax * kg, gap * FUEL.carryShare);

  const baseGkg = carbGkgFor(load, tomorrowHard);
  const carbs = Math.max(Math.round(FUEL.carbRest * kg), Math.round(baseGkg * kg + carry));

  // ── leanness: steer fat by the weight trend ──────────────────────────────
  const trend = weightTrend(weights, date);
  let fat = FUEL.fatGkg * kg, fatWhy = null;
  if (trend != null && trend > 0.25) { fat -= 15; fatWhy = `weight trending up ${trend.toFixed(2)} kg/week — fat trimmed 15 g`; }
  else if (trend != null && trend < -0.5) { fat += 10; fatWhy = `weight falling ${Math.abs(trend).toFixed(2)} kg/week — faster than fuelling allows, fat +10 g`; }
  fat = Math.round(Math.max(FUEL.fatFloorGkg * kg, fat));

  const protein = Math.round(FUEL.proteinGkg * kg);
  const kcal = Math.round(carbs * 4 + protein * 4 + fat * 9);
  const eaten = eatenOn(date);

  // ── why, in his terms ────────────────────────────────────────────────────
  const why = [];
  const doneNames = acts(date).filter(a => a._trimp > 5).map(a => a.Title || a["Activity Type"]);
  why.push(load < 5
    ? `No training today → ${FUEL.carbRest.toFixed(1)} g/kg floor.`
    : `Today's load ${Math.round(load)} TRIMP` +
      (done > 5 ? ` (${Math.round(done)} done${doneNames.length ? `: ${doneNames.join(", ")}` : ""}` +
        (toCome > 5 ? `, ${Math.round(toCome)} still to come)` : ")") : "") +
      ` → ${carbGkgFor(load).toFixed(1)} g/kg.`);
  if (Math.abs(load - asPlanned) >= 15 && done > 5) {
    const dg = Math.round((carbGkgFor(load) - carbGkgFor(asPlanned)) * kg);
    why.push(`${dg > 0 ? "More" : "Less"} than the plan's ${Math.round(asPlanned)} TRIMP → ${dg > 0 ? "+" : "−"}${Math.abs(dg)} g carbs vs the planned day.`);
  }
  if (tomorrowHard) why.push(`Tomorrow has a quality session (~${Math.round(tomorrow)} TRIMP) → +${FUEL.preloadGkg} g/kg to go in stocked.`);
  if (logged.length && Math.abs(carry) >= 10) {
    why.push(gap < 0
      ? `Last ${logged.length} logged day${logged.length > 1 ? "s" : ""} ${Math.round(-gap)} g carbs short of what the work actually burned → +${Math.round(carry)} g today to catch up.`
      : `Last ${logged.length} logged day${logged.length > 1 ? "s" : ""} ${Math.round(gap)} g carbs over → −${Math.round(-carry)} g today.`);
  } else if (logged.length) {
    why.push(`Last ${logged.length} logged day${logged.length > 1 ? "s" : ""} fuelled about right (${gap >= 0 ? "+" : "−"}${Math.abs(Math.round(gap))} g carbs) — no carry-over.`);
  }
  // The bodybuilding habit shows up as fat and protein standing in for carbs.
  // When that is the pattern, say so: the fix is a swap, not eating more.
  const fatLogged = history.filter(h => h.ate != null).map(h => eatenOn(h.date).fat).filter(v => v != null);
  const fatAvg = fatLogged.length ? fatLogged.reduce((a, b) => a + b, 0) / fatLogged.length : null;
  if (gap < 0 && fatAvg != null && fatAvg > fat + 15) {
    why.push(`Fat has averaged ${Math.round(fatAvg)} g against ${fat} g — every 10 g of fat swapped out makes room for ~22 g of carbs at the same calories.`);
  }
  if (fatWhy) why.push(`${fatWhy[0].toUpperCase()}${fatWhy.slice(1)}.`);
  else if (trend != null) why.push(`Weight steady (${trend >= 0 ? "+" : "−"}${Math.abs(trend).toFixed(2)} kg/week) — fat at ${FUEL.fatGkg} g/kg.`);

  // ── timing around what is still to come ──────────────────────────────────
  // Lines on the same day are usually one outing (the circle and its roxzone
  // block), so "before" goes on the first and "after" on the last, not both
  // on each.
  const timing = upcoming.map((s, i) => {
    const min = planDurationMin(s.text) ?? (s.type === "tennis" ? plan.model.tennis.min : plan.model.plan.min);
    const hard = priceOf(s) >= FUEL.hardTrimp || planIntensity(s, plan.model) >= 150;
    const anyHard = upcoming.some(u => priceOf(u) >= FUEL.hardTrimp || planIntensity(u, plan.model) >= 150);
    const parts = [];
    if (i === 0) parts.push(`${Math.round((anyHard ? 1.0 : 0.5) * kg / 5) * 5} g carbs 2–3 h before`);
    if (min >= 75) parts.push(`${min >= 120 ? 60 : 30}–${min >= 120 ? 90 : 60} g/h during`);
    if (i === upcoming.length - 1 && anyHard) parts.push(`${Math.round(kg / 5) * 5} g carbs + 30 g protein within 2 h after`);
    return { text: String(s.text).replace(/^⏱\s*/, "").split(/[·—]/)[0].trim(), detail: parts.join(" · ") };
  }).filter(t => t.detail);

  return {
    kg, load, done, toCome, tomorrow, trend,
    target: { kcal, carbs, protein, fat, carbGkg: carbs / kg },
    eaten, history, why, timing,
  };
}

function MacroBar({ label, eaten, target, unit = "g", strict = false }) {
  const has = eaten != null;
  const left = has ? target - eaten : target;
  const over = has && left < 0;
  // Over on carbs/protein is a watch, not an alarm; over on energy is the one
  // that works against staying lean, so only that one goes red.
  const tone = !has ? "mute" : over ? (strict && -left > target * 0.08 ? "bad" : "warn") : "accent";
  return (
    <div style={{ minWidth:0 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:8 }}>
        <span style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.12em", color:T.ink3 }}>{label}</span>
        <span className="num" style={{ fontSize:10.5, color:T.ink3 }}>{has ? `${eaten} / ` : ""}{target}{unit}</span>
      </div>
      <div className="num" style={{ fontSize:24, fontWeight:800, color: over ? TONE[tone] : T.ink, letterSpacing:"-0.02em", lineHeight:1.2, margin:"3px 0 6px" }}>
        {over ? `+${-left}` : left}<span style={{ fontSize:11, fontWeight:600, color:T.ink3, marginLeft:3 }}>{unit} {over ? "over" : "left"}</span>
      </div>
      <Bar value={has ? pct(eaten, target) : 0} tone={tone} height={6} />
    </div>
  );
}

function FuelCard({ ana, plan, health }) {
  const date = new Date().toLocaleDateString("sv-SE");
  const f = fuelPlan({ ana, plan, health, date });
  const { target: tg, eaten } = f;
  const synced = LAST_MFP ? new Date(LAST_MFP) : null;
  const clock = d => d.toLocaleTimeString(undefined, { hour:"2-digit", minute:"2-digit" });

  return (
    <Card pad={0} lift={false} style={{ marginBottom:20, overflow:"hidden" }}>
      <div style={{ padding:"16px 20px 14px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:10, flexWrap:"wrap", marginBottom:14 }}>
          <div>
            <span style={{ fontSize:11, fontWeight:800, letterSpacing:"0.14em", color:T.ink2 }}>FUEL TODAY</span>
            <span className="num" style={{ fontSize:11.5, color:T.ink3, marginLeft:10 }}>
              {tg.kcal} kcal · {tg.carbGkg.toFixed(1)} g/kg carbs at {f.kg} kg
            </span>
          </div>
          <span className="num" style={{ fontSize:10.5, color:T.ink3 }}>
            {eaten ? `diary ${synced ? `synced ${clock(synced)}` : ""}` : "nothing logged yet today"}
          </span>
        </div>
        <div className="grid g4">
          <MacroBar label="CARBS" eaten={eaten?.carbs} target={tg.carbs} />
          <MacroBar label="PROTEIN" eaten={eaten?.protein} target={tg.protein} />
          <MacroBar label="FAT" eaten={eaten?.fat} target={tg.fat} />
          <MacroBar label="CALORIES" eaten={eaten?.kcal} target={tg.kcal} unit="" strict />
        </div>
      </div>

      <div className="split-even" style={{ borderTop:`1px solid ${T.lineDim}`, padding:"12px 20px 14px", gap:18 }}>
        <div>
          <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.12em", color:T.ink3, marginBottom:6 }}>WHY THIS TARGET</div>
          {f.why.map((w, i) => (
            <div key={i} style={{ fontSize:11.5, color:T.ink2, lineHeight:1.55, padding:"2px 0" }}>· {w}</div>
          ))}
          {f.timing.length > 0 && (
            <>
              <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.12em", color:T.ink3, margin:"10px 0 6px" }}>AROUND WHAT'S STILL TO COME</div>
              {f.timing.map((t, i) => (
                <div key={i} style={{ fontSize:11.5, color:T.ink2, lineHeight:1.55, padding:"2px 0" }}>
                  <strong style={{ color:T.ink }}>{t.text}</strong> — {t.detail}
                </div>
              ))}
            </>
          )}
        </div>
        <div>
          <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.12em", color:T.ink3, marginBottom:6 }}>CARBS VS WHAT THE TRAINING NEEDED</div>
          {f.history.map(h => {
            const ok = h.ate == null ? null : Math.abs(h.ate - h.need) / h.need <= 0.15;
            const tone = h.ate == null ? "mute" : ok ? "ok" : h.ate < h.need ? "bad" : "warn";
            const max = Math.max(...f.history.map(x => Math.max(x.need, x.ate || 0)), 1);
            return (
              <div key={h.date} style={{ display:"flex", alignItems:"center", gap:9, padding:"4px 0" }}>
                <span className="num" style={{ width:46, fontSize:10.5, color:T.ink3, flexShrink:0 }}>{fmtISO(h.date)}</span>
                <div style={{ flex:1, position:"relative", display:"flex" }}>
                  <Bar value={h.ate == null ? 0 : pct(h.ate, max)} tone={tone} height={7} />
                  <div style={{ position:"absolute", top:-3, bottom:-3, width:2, borderRadius:1, background:T.ink2,
                    left:`calc(${pct(h.need, max)}% - 1px)` }} />
                </div>
                <span className="num" style={{ width:92, textAlign:"right", fontSize:10.5, color: h.ate == null ? T.ink3 : TONE[tone], flexShrink:0 }}>
                  {h.ate == null ? "not logged" : `${h.ate} / ${h.need} g`}
                </span>
              </div>
            );
          })}
          <div style={{ fontSize:10, color:T.ink3, marginTop:6, lineHeight:1.5 }}>
            Tick = carbs that day's work burned (HR × duration) plus the 3.0 g/kg rest floor. Green within 15%. Only yesterday feeds today's catch-up.
          </div>
        </div>
      </div>
    </Card>
  );
}

function TodayView({ ana, health, plan, go }) {
  const { yesterday, tsb, daysSinceHard } = ana;
  const daily = health.daily;
  const today = daily[daily.length - 1] || {};
  const lastSleep = health.sleep[health.sleep.length - 1];
  const sleepMin = lastSleep ? lastSleep.deep + lastSleep.rem + lastSleep.light : null;
  const hrv = today.hrv || null;

  const R = readiness(tsb, daysSinceHard, hrv, hrvBaseline);
  const tone = R >= 7 ? "ok" : R >= 4 ? "warn" : "bad";
  const label = R >= 7 ? "Ready to push" : R >= 4 ? "Train smart" : "Take it easy";
  const facts = [
    hrv ? `HRV ${hrv} / ${hrvBaseline}` : null,
    sleepMin ? `slept ${fmtMin(sleepMin)}` : null,
    `form ${tsb >= 0 ? "+" : "−"}${Math.abs(tsb).toFixed(0)}`,
  ].filter(Boolean).join(" · ");

  const day = plan.today;
  const sessions = day?.sessions || [];
  const extras = day?._unplanned || [];
  const logged = useMemo(loggedToday, []);
  const list = weekChecklist(plan);
  const left = list.filter(x => x.s._status !== "done").length;

  const f = fuelPlan({ ana, plan, health, date: new Date().toLocaleDateString("sv-SE") });
  const gap = (k) => f.target[k] - (f.eaten?.[k] ?? 0);
  const fuelLine = `${Math.max(0, gap("carbs"))}g carbs · ${Math.max(0, gap("protein"))}g protein left`;

  const keyAct = yesterday.find(isHyrox) || yesterday.find(a => isRun(a) && a._avgHR > 120) || yesterday[0];
  const metrics = sessionMetrics(keyAct);

  return (
    <div className="fade narrow">
      {/* ── READINESS — one row; the charts are a tap away in Stats ─────── */}
      <button className="tap" onClick={() => go("stats", "body")} style={{ display:"flex", alignItems:"center", gap:14, width:"100%",
        textAlign:"left", padding:"12px 14px", marginBottom:18, borderRadius:14, cursor:"pointer",
        background:`linear-gradient(135deg, ${TONE_BG[tone]}, ${T.panel} 70%)`, border:`1px solid ${TONE[tone]}44` }}>
        <span className="num" style={{ fontSize:30, fontWeight:900, color:TONE[tone], letterSpacing:"-0.03em", lineHeight:1 }}>
          {R}<span style={{ fontSize:12, fontWeight:700, color:T.ink3 }}>/10</span>
        </span>
        <span style={{ minWidth:0, flex:1 }}>
          <span style={{ display:"block", fontSize:14.5, fontWeight:800, color:T.ink }}>{label}</span>
          <span className="num" style={{ display:"block", fontSize:11.5, color:T.ink3, marginTop:2,
            overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{facts}</span>
        </span>
        <span style={{ color:T.ink3, fontSize:14 }}>›</span>
      </button>

      {/* ── TODAY ────────────────────────────────────────────────────── */}
      <Sec title="Today" right={new Date(TODAY).toLocaleDateString(undefined, { weekday:"long", month:"short", day:"numeric" })} style={{ marginBottom:18 }}>
        {sessions.map((s, i) => <PlanLine key={i} s={s} logged={logged.has(logKeyFor(s))} />)}
        {extras.map((a, i) => <DoneLine key={`u${i}`} a={a} />)}
        {sessions.length === 0 && extras.length === 0 && (
          <div style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", border:`1px dashed ${T.line}`, borderRadius:12 }}>
            <span style={{ flex:1, fontSize:14, fontWeight:600, color:T.ink2 }}>Free day — nothing asked.</span>
            <a href="/log/" className="logbtn">Log</a>
          </div>
        )}
      </Sec>

      {/* ── THIS WEEK ────────────────────────────────────────────────── */}
      {plan.governor && (
        <Sec title="This week" right={list.length ? `${list.length - left} of ${list.length} done` : plan.governor.theme} style={{ marginBottom:18 }}>
          <Card pad="6px 14px 14px" lift={false}>
            {list.map(({ s, day: d }, i) => (
              <div key={i} style={{ borderBottom:`1px solid ${T.lineDim}` }}>
                <PlanLine s={s} size="tight" day={s._status === "done" ? null : d.date === TODAY ? "TODAY" : d.dow} />
              </div>
            ))}
            <WeekGovernor governor={plan.governor} />
          </Card>
        </Sec>
      )}

      {/* ── everything else: one row each ────────────────────────────── */}
      <Fold title="FUEL" summary={fuelLine}>
        <FuelCard ana={ana} plan={plan} health={health} />
      </Fold>
      <Fold title="YESTERDAY" summary={yesterday.length ? yesterday.map(a => a.Title || a["Activity Type"]).join(" · ") : "nothing recorded"}>
        {yesterday.length === 0 && <Card><Empty>No activity recorded yesterday.</Empty></Card>}
        {yesterday.map((a, i) => (
          <Card key={i} pad={13} style={{ marginBottom:8, display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontSize:20, width:26, textAlign:"center", flexShrink:0 }}>{getEmoji(a)}</span>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:700, color:getColor(a) }}>{a.Title || a["Activity Type"]}</div>
              <div className="num" style={{ fontSize:11.5, color:T.ink3, marginTop:3 }}>
                {fmtDur(shownDur(a))}{officialDur(a) ? " 🏁" : ""}
                {a._avgHR > 0 ? ` · ♥ ${a._avgHR}${parseNum(a["Max HR"]) ? `/${parseNum(a["Max HR"])}` : ""}` : ""}
                {a._dist > 0 ? ` · ${a._dist.toFixed(1)} km` : ""}
                {a["Avg Speed"] && a["Avg Speed"] !== "--" && isRun(a) ? ` · ${speedToPace(a["Avg Speed"])}` : ""}
              </div>
            </div>
            {a._trimp > 0 && <Tag tone={a._trimp > 80 ? "bad" : a._trimp > 40 ? "warn" : "ok"}>TRIMP {a._trimp.toFixed(0)}</Tag>}
          </Card>
        ))}
        {metrics.length > 0 && (
          <div className="grid g4" style={{ marginTop:8 }}>
            {metrics.map((m, i) => <Stat key={i} pad={12} label={m.label} value={m.value} sub={m.note} tone={m.tone} accentBar />)}
          </div>
        )}
      </Fold>
    </div>
  );
}

/* ── segmented sub-navigation ────────────────────────────────────────────── */
function SubNav({ items, value, onChange }) {
  return (
    <div className="scroll-x no-bar" style={{ display:"flex", gap:4, padding:3, background:T.bgSoft,
      border:`1px solid ${T.line}`, borderRadius:11, marginBottom:18, width:"fit-content", maxWidth:"100%" }}>
      {items.map(([k, l]) => (
        <button key={k} className="tap" onClick={() => onChange(k)} style={{
          padding:"7px 15px", borderRadius:8, fontSize:11.5, fontWeight:700, whiteSpace:"nowrap",
          letterSpacing:"0.04em", cursor:"pointer", transition:"all .16s ease",
          background: value === k ? T.accent : "transparent",
          color: value === k ? "#fff" : T.ink3,
        }}>{l}</button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TRAIN — plan · load · log
   ═══════════════════════════════════════════════════════════════════════════ */
function PlanBoard({ plan }) {
  const WEEKS = plan.weeks;
  const todayWk = WEEKS.findIndex(w => w.days.some(d => d.date === TODAY));
  const [wk, setWk] = useState(Math.max(0, todayWk));
  const week = WEEKS[wk];
  const raceIdx = WEEKS.findIndex(w => w.days.some(d => d.sessions.some(s => s.type === "race")));
  const target = getWeekTarget(week.days[0].date, week.days[week.days.length - 1].date);
  const total = week.days.reduce((s, d) => s + (d._trimp || 0), 0);

  return (
    <div className="narrow">
      <div className="scroll-x no-bar" style={{ display:"flex", gap:7, marginBottom:14 }}>
        {WEEKS.map((w, i) => (
          <Chip key={i} active={wk === i} tone={i === raceIdx ? "warn" : "accent"} onClick={() => setWk(i)}>
            WK{w.week}{i === raceIdx ? " 🏁" : ""}{i === todayWk ? " ●" : ""}
          </Chip>
        ))}
      </div>

      <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between", gap:12, marginBottom:12 }}>
        <div style={{ minWidth:0 }}>
          <div style={{ fontSize:17, fontWeight:800, color:T.ink, letterSpacing:"-0.01em" }}>{week.theme}</div>
          <div style={{ fontSize:11.5, color:T.ink3, marginTop:2 }}>Week {week.week} · {week.label}</div>
        </div>
        {wk !== todayWk && target.hi > 0 && (
          <span className="num" style={{ fontSize:11.5, color:T.ink3, flexShrink:0 }}>
            {total > 0 ? <><strong style={{ color:T.ink }}>{total}</strong> of </> : ""}{target.lo}–{target.hi}
          </span>
        )}
      </div>

      {wk === todayWk && plan.governor && (
        <Card pad="4px 14px 14px" lift={false} style={{ marginBottom:14 }}><WeekGovernor governor={plan.governor} /></Card>
      )}

      {/* One row per day: what was asked, then what was done. A day with
          neither is a single quiet line, not a paragraph about why. */}
      <Card pad="2px 14px" lift={false}>
        {week.days.map((day, di) => {
          const isToday = day.date === TODAY;
          const empty = day.sessions.length === 0 && (day._unplanned || []).length === 0;
          return (
            <div key={di} style={{ display:"flex", gap:12, padding:"8px 0",
              borderBottom: di < week.days.length - 1 ? `1px solid ${T.lineDim}` : "none" }}>
              <div style={{ width:38, flexShrink:0, paddingTop:9 }}>
                <div style={{ fontSize:10.5, fontWeight:800, letterSpacing:"0.08em", color: isToday ? T.accentIn : T.ink2 }}>{day.dow}</div>
                <div className="num" style={{ fontSize:10, color:T.ink3, marginTop:1 }}>{day.label.split(" ")[1]}</div>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                {day.sessions.map((s, si) => <PlanLine key={si} s={s} size="tight" />)}
                {(day._unplanned || []).map((a, ai) => <DoneLine key={`u${ai}`} a={a} tight />)}
                {empty && <div style={{ fontSize:12, color:T.ink3, padding:"8px 0" }}>{day.date < TODAY ? "—" : "Free"}</div>}
              </div>
              {day._trimp > 0 && (
                <span className="num" style={{ fontSize:10.5, color:T.ink3, paddingTop:10, flexShrink:0 }}>{day._trimp}</span>
              )}
            </div>
          );
        })}
      </Card>

      {wk === todayWk && <div style={{ marginTop:14 }}><Fold title="ADJUSTMENTS" summary={plan.adjustments.length ? `${plan.adjustments.length} this week` : "none"}>
        <PlanAdjustments plan={plan} />
      </Fold></div>}
    </div>
  );
}

function LoadPanel({ ana, activities }) {
  const { atl, ctl, tsb, weeklyTrimp, zoneMinutes, totalZoneMin, paceTrend } = ana;
  const formTone = tsb >= 5 ? "ok" : tsb >= -10 ? "info" : tsb >= -20 ? "warn" : "bad";
  const formWord = tsb >= 5 ? "fresh" : tsb >= -10 ? "optimal" : tsb >= -20 ? "tired" : "fatigued";
  const formMsg = tsb >= 5 ? "Fresh — green light for a hard session."
    : tsb >= -10 ? "Normal training fatigue. Prescribed load is fine."
    : tsb >= -20 ? "Fatigue accumulating — protect sleep and keep intensity controlled."
    : "High fatigue — favour recovery or easy volume.";

  const days = [];
  for (let d = 13; d >= 0; d--) {
    const acts = activities.filter(a => a._days === d);
    const base = new Date(TODAY); base.setDate(base.getDate() - d);
    days.push({ d, acts, total: acts.reduce((s, a) => s + a._trimp, 0), date: base });
  }
  const maxDay = Math.max(...days.map(x => x.total), 60);
  // Shared x-scale for the weekly roadmap: the biggest actual week or target,
  // whichever is larger, plus a little headroom.
  const roadmapMax = Math.max(
    ...weeklyTrimp.map(w => w.trimp),
    ...weeklyTrimp.map(w => getWeekTarget(w.weekStartISO, w.weekEndISO).hi),
    1) * 1.05;

  return (
    <div>
      <div className="grid g3" style={{ marginBottom:12 }}>
        <Stat label="ATL · fatigue" value={atl.toFixed(0)} sub="7-day acute load" tone="bad" accentBar />
        <Stat label="CTL · fitness" value={ctl.toFixed(0)} sub="42-day chronic load" tone="ok" accentBar />
        <Stat label="Form · TSB" value={`${tsb >= 0 ? "+" : ""}${tsb.toFixed(0)}`} sub={formWord} tone={formTone} accentBar />
      </div>
      <Note tone={formTone}>{formMsg}</Note>

      <Sec title="Daily load" sub="Last 14 days · TRIMP per day" style={{ marginTop:22 }}>
        <Card pad={16}>
          <div style={{ display:"flex", alignItems:"flex-end", gap:4, height:130 }}>
            {days.map((x, i) => {
              const h = Math.max(2, (x.total / maxDay) * 100);
              const tone = x.total > 90 ? "bad" : x.total > 45 ? "warn" : x.total > 0 ? "ok" : "mute";
              return (
                <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4, minWidth:0 }}
                     title={`${x.date.toDateString()} — TRIMP ${x.total.toFixed(0)}`}>
                  <div className="num" style={{ fontSize:9, color: x.total > 0 ? TONE[tone] : "transparent" }}>{x.total.toFixed(0)}</div>
                  <div style={{ width:"100%", height:78, display:"flex", alignItems:"flex-end" }}>
                    <div style={{ width:"100%", height:`${h}%`, background:TONE[tone], opacity: x.d === 0 ? 1 : 0.75,
                                  borderRadius:"4px 4px 2px 2px", transition:"height .5s ease" }} />
                  </div>
                  <div style={{ fontSize:11, height:14 }}>{x.acts.slice(0,1).map((a, ai) => <span key={ai}>{getEmoji(a)}</span>)}</div>
                  <div style={{ fontSize:8.5, color: x.d === 0 ? T.accentIn : T.ink3, whiteSpace:"nowrap" }}>
                    {x.d === 0 ? "today" : x.date.toLocaleDateString("en", { day:"numeric" })}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </Sec>

      <Sec title="Weekly roadmap" sub="Actual TRIMP against the target band · Monday to Sunday">
        <Card pad={16}>
          {weeklyTrimp.map((w, i) => {
            const isCurrent = w.weekStartISO <= TODAY && w.weekEndISO >= TODAY;
            const isPast = w.weekEndISO < TODAY;
            const { lo, hi, theme } = getWeekTarget(w.weekStartISO, w.weekEndISO);
            // One shared scale across every row. Capping each bar at its own
            // target made a 703 week and a 500 week both render as a full bar.
            const p = roadmapMax > 0 ? (w.trimp / roadmapMax) * 100 : 0;
            const status = w.trimp === 0 || hi === 0 ? "mute" : (w.trimp >= lo && w.trimp <= hi) ? "ok" : w.trimp > hi ? "warn"
              : isCurrent ? "info" : "bad";   // still in progress — under the floor is not a miss yet
            const loPct = roadmapMax > 0 ? (lo / roadmapMax) * 100 : 0;
            const hiPct = roadmapMax > 0 ? (hi / roadmapMax) * 100 : 0;
            return (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:11, marginBottom:11, opacity: isPast && !isCurrent ? 0.6 : 1 }}>
                <div style={{ minWidth:104 }}>
                  <div style={{ fontSize:11.5, fontWeight: isCurrent ? 800 : 600, color: isCurrent ? T.accentIn : T.ink }}>
                    {w.label}{isCurrent && " ←"}
                  </div>
                  <div style={{ fontSize:9.5, color:T.ink3 }}>{theme}</div>
                </div>
                <div style={{ flex:1, background:T.lineDim, borderRadius:6, height:22, position:"relative", overflow:"hidden", minWidth:60 }}>
                  {hi > 0 && <div style={{ position:"absolute", left:`${loPct}%`, width:`${Math.max(0, hiPct - loPct)}%`,
                    top:0, bottom:0, background:"rgba(52,211,153,0.12)" }} />}
                  <div style={{ height:"100%", width:`${p}%`, background:TONE[status], opacity:0.85, borderRadius:6, transition:"width .5s ease" }} />
                  {hi > 0 && <>
                    <div style={{ position:"absolute", left:`${loPct}%`, top:0, bottom:0, width:2, background:T.ok, opacity:0.75 }} />
                    <div style={{ position:"absolute", left:`${hiPct}%`, top:0, bottom:0, width:2, background:T.warn, opacity:0.75 }} />
                  </>}
                </div>
                <div className="num" style={{ fontSize:12.5, fontWeight:800, color:TONE[status], minWidth:36, textAlign:"right" }}>
                  {w.trimp > 0 ? w.trimp : "—"}
                </div>
                <div className="num" style={{ fontSize:9.5, color:T.ink3, minWidth:54, textAlign:"right" }}>{hi > 0 ? `${lo}–${hi}` : "rest"}</div>
              </div>
            );
          })}
          <div style={{ display:"flex", gap:14, marginTop:10, paddingTop:10, borderTop:`1px solid ${T.lineDim}`, fontSize:10, color:T.ink3, flexWrap:"wrap" }}>
            {[["ok","In target band"],["warn","Over target"],["bad","Under target"]].map(([t, l]) => (
              <span key={l} style={{ display:"flex", alignItems:"center", gap:5 }}>
                <span style={{ width:9, height:9, borderRadius:3, background:TONE[t] }} />{l}
              </span>
            ))}
          </div>
        </Card>
      </Sec>

      <Sec title="Upcoming phases" sub="Planned targets through race day">
        <div className="grid g2">
          {TAPER_PLAN.filter(b => b.start > TODAY).map((b, i) => {
            const sd = new Date(b.start), ed = new Date(b.end);
            const lbl = sd.getMonth() === ed.getMonth()
              ? `${MON[sd.getMonth()]} ${sd.getDate()}–${ed.getDate()}`
              : `${MON[sd.getMonth()]} ${sd.getDate()}–${MON[ed.getMonth()]} ${ed.getDate()}`;
            return (
              <Card key={i} pad={14} style={{ borderStyle:"dashed" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:8 }}>
                  <span style={{ fontSize:12.5, fontWeight:800, color:T.ink }}>{b.theme}</span>
                  <span style={{ fontSize:10, color:T.ink3 }}>{lbl}</span>
                </div>
                <div className="num" style={{ fontSize:11.5, color:T.accentIn, marginTop:6, fontWeight:700 }}>{b.lo}–{b.hi} TRIMP</div>
                <div className="clamp3" style={{ fontSize:11, color:T.ink3, marginTop:4, lineHeight:1.5 }}>{b.note}</div>
              </Card>
            );
          })}
        </div>
      </Sec>

      <div className="split-even">
        <Sec title="HR zone distribution" sub="Last 28 days, by session average">
          <Card pad={16}>
            {totalZoneMin > 0 ? <>
              {[["E","VO₂max","bad"],["D","Development","warn"],["C","Intensive","warn"],["B","Aerobic","ok"],["A","Recovery","mute"]].map(([z, name, tone]) => {
                const mins = Math.round(zoneMinutes[z]);
                const p = pct(mins, totalZoneMin);
                return (
                  <div key={z} style={{ display:"flex", alignItems:"center", gap:9, marginBottom:9 }}>
                    <div style={{ width:22, height:22, borderRadius:"50%", background:TONE_BG[tone], border:`1px solid ${TONE[tone]}55`,
                                  color:TONE[tone], fontSize:10, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{z}</div>
                    <Bar value={p} tone={tone} height={16} radius={5} />
                    <div className="num" style={{ fontSize:11, fontWeight:700, color:TONE[tone], minWidth:34, textAlign:"right" }}>{p.toFixed(0)}%</div>
                    <div className="num" style={{ fontSize:10, color:T.ink3, minWidth:74 }}>{mins}m · {name}</div>
                  </div>
                );
              })}
              <Note tone="accent" icon="◆">Ideal Hyrox split: ~40% zone B/C aerobic · ~35% zone D/E race intensity · ~25% recovery.</Note>
            </> : <Empty>No HR data in the last 28 days.</Empty>}
          </Card>
        </Sec>

        <Sec title="Aerobic efficiency" sub="Pace at comparable heart rate">
          <Card pad={16}>
            {paceTrend.length < 2 ? <Empty>Need at least 2 Z2/Z3 runs to show a trend.</Empty> : (() => {
              const maxSec = Math.max(...paceTrend.map(p => p.paceSec));
              const minSec = Math.min(...paceTrend.map(p => p.paceSec));
              const fmtPace = s => `${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,"0")}`;
              const first = paceTrend[0], last = paceTrend[paceTrend.length-1];
              const diff = first.paceSec - last.paceSec;
              return <>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10, marginBottom:14, flexWrap:"wrap" }}>
                  <div>
                    <div className="num" style={{ fontSize:19, fontWeight:800, color: diff > 0 ? T.ok : diff < -10 ? T.bad : T.ink }}>
                      {diff > 0 ? `↑ ${fmtPace(Math.abs(diff))}/km faster` : diff < 0 ? `↓ ${fmtPace(Math.abs(diff))}/km slower` : "→ stable"}
                    </div>
                    <div style={{ fontSize:10.5, color:T.ink3, marginTop:2 }}>vs first recorded run in range</div>
                  </div>
                  <div className="num" style={{ textAlign:"right", fontSize:11, color:T.ink2 }}>
                    <div>{fmtPace(first.paceSec)} → {fmtPace(last.paceSec)}/km</div>
                    <div style={{ fontSize:10, color:T.ink3 }}>♥ {first.hr} → {last.hr} bpm</div>
                  </div>
                </div>
                {paceTrend.map((p, i) => (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:9, marginBottom:6 }}>
                    <div className="num" style={{ fontSize:9.5, color:T.ink3, minWidth:62 }}>{fmtISO(p.date)}</div>
                    <Bar value={(p.paceSec / (maxSec || 1)) * 88 + 12}
                      tone={p.paceSec <= minSec + (maxSec - minSec) * 0.34 ? "ok" : p.paceSec >= maxSec - (maxSec - minSec) * 0.2 ? "bad" : "warn"}
                      height={14} radius={5} />
                    <div className="num" style={{ fontSize:10.5, fontWeight:700, color:T.run, minWidth:46, textAlign:"right" }}>{fmtPace(p.paceSec)}</div>
                    <div className="num" style={{ fontSize:9.5, color:T.ink3, minWidth:34, textAlign:"right" }}>{p.hr}</div>
                  </div>
                ))}
                <Note tone="accent" icon="◆">Longer bar = slower pace. Faster at the same HR means the aerobic engine is adapting; race target is sub-5:00/km at HR 140.</Note>
              </>;
            })()}
          </Card>
        </Sec>
      </div>
    </div>
  );
}

const LOG_FILTERS = [
  ["all", "All"],
  ["hyrox", "🦘 Hyrox"],
  ["run", "🏃 Run"],
  ["tennis", "🎾 Tennis"],
  ["strength", "💪 Strength"],
];

function LogPanel({ activities }) {
  const [f, setF] = useState("all");
  const match = (a) => f === "all" || (f === "hyrox" && isHyrox(a)) || (f === "run" && isRun(a) && !isHyrox(a))
    || (f === "tennis" && isTennis(a)) || (f === "strength" && isStrength(a));
  const list = activities.filter(match).slice(0, 40);
  const totalTrimp = list.reduce((s, a) => s + a._trimp, 0);

  return (
    <div>
      <div className="scroll-x no-bar" style={{ display:"flex", gap:7, marginBottom:14, alignItems:"center" }}>
        {LOG_FILTERS.map(([k, l]) => <Chip key={k} active={f === k} onClick={() => setF(k)}>{l}</Chip>)}
        <span className="num" style={{ fontSize:10.5, color:T.ink3, marginLeft:6, whiteSpace:"nowrap" }}>
          {list.length} sessions · {totalTrimp.toFixed(0)} TRIMP
        </span>
      </div>
      {list.length === 0 && <Card><Empty>Nothing logged in this category yet.</Empty></Card>}
      <div className="grid g2">
        {list.map((a, i) => (
          <Card key={i} pad={13} style={{ display:"flex", gap:12, alignItems:"center" }}>
            <span style={{ fontSize:19, width:26, textAlign:"center", flexShrink:0 }}>{getEmoji(a)}</span>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", gap:8, alignItems:"baseline" }}>
                <span style={{ fontSize:12.5, fontWeight:700, color:getColor(a), overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {a.Title || a["Activity Type"]}
                </span>
                <span style={{ fontSize:9.5, color:T.ink3, whiteSpace:"nowrap" }}>
                  {a._days === 0 ? "today" : a._days === 1 ? "yesterday" : `${a._days}d ago`}
                </span>
              </div>
              <div className="num" style={{ fontSize:11, color:T.ink3, marginTop:3 }}>
                {fmtDur(shownDur(a))}{officialDur(a) ? " 🏁" : ""}
                {a._avgHR > 0 ? ` · ♥ ${a._avgHR}` : ""}
                {a._dist > 0 ? ` · ${a._dist.toFixed(1)}km` : ""}
                {a["Avg Speed"] && a["Avg Speed"] !== "--" && isRun(a) ? ` · ${speedToPace(a["Avg Speed"])}` : ""}
                {a._trimp > 0 ? ` · TRIMP ${a._trimp.toFixed(0)}` : ""}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function WeekView({ ana, activities, plan }) {
  const [tab, setTab] = useState("plan");
  return (
    <div className="fade">
      <SubNav items={[["plan","PLAN"],["load","LOAD"],["log","HISTORY"]]} value={tab} onChange={setTab} />
      {tab === "plan" && <PlanBoard plan={plan} />}
      {tab === "load" && <LoadPanel ana={ana} activities={activities} />}
      {tab === "log"  && <LogPanel activities={activities} />}
    </div>
  );
}

/* ── dual-axis line chart (load vs recovery) ─────────────────────────────── */
function DualLine({ points, aKey, bKey, aColor, bColor, aLabel, bLabel, height = 210 }) {
  if (!points || points.length < 2) return <Empty>Not enough data yet.</Empty>;
  const aVals = points.map(p => p[aKey]).filter(v => v != null);
  const bVals = points.map(p => p[bKey]).filter(v => v != null);
  if (!aVals.length || !bVals.length) return <Empty>Not enough data yet.</Empty>;
  const aMax = Math.max(...aVals, 1);
  const bMin = Math.min(...bVals), bMax = Math.max(...bVals);
  const W = 1000, H = 100, padT = 6, padB = 6;
  const innerH = H - padT - padB;
  const xAt = i => (i / (points.length - 1)) * W;
  const yA = v => padT + innerH - (v / aMax) * innerH;
  const yB = v => padT + innerH - ((v - bMin) / (bMax - bMin || 1)) * innerH;
  const aPath = smoothPath(points.map((p, i) => [xAt(i), yA(p[aKey] ?? 0)]));
  const bPath = smoothPath(points.map((p, i) => p[bKey] != null ? [xAt(i), yB(p[bKey])] : null).filter(Boolean));
  const labelIdx = [0, Math.floor(points.length / 3), Math.floor(2 * points.length / 3), points.length - 1];

  return (
    <div>
      <div style={{ display:"flex", gap:16, marginBottom:10, fontSize:10.5, flexWrap:"wrap" }}>
        <span style={{ color:aColor, fontWeight:700 }}>━ {aLabel}</span>
        <span style={{ color:bColor, fontWeight:700 }}>━ {bLabel}</span>
      </div>
      <div style={{ position:"relative", height, paddingRight:36 }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display:"block" }}>
          {[padT, H/2, H - padB].map((y, i) => (
            <line key={i} x1="0" x2={W} y1={y} y2={y} stroke={T.lineDim} strokeDasharray="4,5" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={aPath} fill="none" stroke={aColor} strokeWidth="2" strokeLinejoin="round" opacity="0.9" vectorEffect="non-scaling-stroke" />
          <path d={bPath} fill="none" stroke={bColor} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="num" style={{ position:"absolute", right:0, top:0, bottom:0, width:34, paddingLeft:6,
          display:"flex", flexDirection:"column", justifyContent:"space-between", fontSize:9.5 }}>
          <span style={{ color:bColor }}>{Math.round(bMax)}</span>
          <span style={{ color:bColor }}>{Math.round(bMin)}</span>
        </div>
        <div className="num" style={{ position:"absolute", left:0, top:-2, fontSize:9.5, color:aColor }}>{Math.round(aMax)}</div>
      </div>
      <div className="num" style={{ display:"flex", justifyContent:"space-between", marginTop:5, paddingRight:36, fontSize:9.5, color:T.ink3 }}>
        {labelIdx.map(i => <span key={i}>{fmtISO(points[i].date)}</span>)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   BODY — recovery · composition · reference
   ═══════════════════════════════════════════════════════════════════════════ */
function RecoveryPanel({ ana }) {
  const daily = HEALTH_DATA.daily;
  const today = daily[daily.length - 1] || {};
  const last7 = HEALTH_DATA.sleep.slice(-7);
  const avgTotal = last7.length ? Math.round(last7.reduce((s, x) => s + x.deep + x.rem + x.light, 0) / last7.length) : 0;
  const lastSleep = HEALTH_DATA.sleep[HEALTH_DATA.sleep.length - 1];
  const lastTotal = lastSleep ? lastSleep.deep + lastSleep.rem + lastSleep.light : 0;
  const scores = daily.filter(d => d.sleep_score != null);
  const latestScore = scores[scores.length - 1];
  const hrvByDate = {};
  daily.forEach(d => { if (d.hrv > 0) hrvByDate[d.date] = d.hrv; });
  const overlay = ana.atlHistory.filter(d => d.atl > 0).slice(-42)
    .map(d => ({ date:d.date, atl:Math.round(d.atl), hrv:hrvByDate[d.date] || null }));
  const readinessSeries = daily.filter(d => d.hrv > 0).slice(-30).map(d => {
    const h = ana.atlHistory.find(a => a.date === d.date);
    return { date:d.date, val: readiness(h ? h.ctl - h.atl : 0, 99, d.hrv, hrvBaseline) };
  });

  return (
    <div>
      <div className="grid g4" style={{ marginBottom:20 }}>
        <Stat label="HRV" value={today.hrv ?? "—"} unit="ms" sub={`7d avg ${avgOf(daily.slice(-7).map(d => d.hrv))} · base ${hrvBaseline}`}
          tone={today.hrv >= hrvBaseline ? "ok" : "warn"} accentBar />
        <Stat label="Resting HR" value={today.rhr ?? "—"} unit="bpm" sub="athlete range 40–46" tone={today.rhr <= 46 ? "ok" : "warn"} accentBar />
        <Stat label="SpO₂" value={today.spo2 != null ? `${today.spo2}%` : "—"} sub="normal >95%" tone={today.spo2 >= 95 ? "ok" : "warn"} accentBar />
        <Stat label="Respiration" value={today.resp ?? "—"} unit="br/min" sub="baseline 10.7–13.7" tone={today.resp <= 14 ? "ok" : "warn"} accentBar />
      </div>

      <div className="split-even">
        <Sec title="HRV trend" sub={`${daily.length} days of overnight readings`}>
          <Card pad={16}>
            <Sparkline data={daily.map(d => [d.date, d.hrv])} color={T.accent} height={120} />
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:8, fontSize:10.5, color:T.ink3 }}>
              <span>Higher = better recovered</span>
              <span className="num" style={{ color:T.accentIn, fontWeight:700 }}>today {today.hrv}ms</span>
            </div>
          </Card>
        </Sec>

        {latestScore && (
          <Sec title="Sleep score" sub="Garmin nightly score">
            <Card pad={16}>
              <div style={{ display:"flex", gap:16, alignItems:"center", marginBottom:12, flexWrap:"wrap" }}>
                <Ring value={latestScore.sleep_score} max={100} size={92} stroke={8}
                  tone={toneOf(latestScore.sleep_score, 80, 60)} label={fmtISO(latestScore.date)} />
                <div style={{ flex:1, minWidth:150 }}>
                  <div className="num" style={{ fontSize:13, color:T.ink }}>
                    7-night average <strong style={{ color:TONE[toneOf(avgOf(scores.slice(-7).map(s => s.sleep_score)), 80, 60)] }}>
                      {avgOf(scores.slice(-7).map(s => s.sleep_score))}
                    </strong>
                  </div>
                  <div style={{ fontSize:10.5, color:T.ink3, marginTop:6, lineHeight:1.7 }}>
                    ≥80 good · 60–79 fair · &lt;60 poor
                  </div>
                </div>
              </div>
              <Sparkline data={scores.map(d => [d.date, d.sleep_score])} color={TONE[toneOf(latestScore.sleep_score, 80, 60)]} height={70} />
            </Card>
          </Sec>
        )}
      </div>

      <Sec title="Sleep architecture" sub="Last 7 nights · deep / REM / light">
        <Card pad={16}>
          <div className="grid g4" style={{ marginBottom:16 }}>
            <Stat pad={12} label="Last night" value={fmtMin(lastTotal)} sub={lastSleep ? `awake ${lastSleep.awake}m` : ""} tone={lastTotal >= 420 ? "ok" : "warn"} />
            <Stat pad={12} label="Deep" value={lastSleep ? `${lastSleep.deep}m` : "—"} sub="target 60–110m" tone={lastSleep && lastSleep.deep >= 60 ? "ok" : "warn"} />
            <Stat pad={12} label="REM" value={lastSleep ? `${lastSleep.rem}m` : "—"} sub="target 90–150m" tone={lastSleep && lastSleep.rem >= 90 ? "ok" : "warn"} />
            <Stat pad={12} label="7-night avg" value={fmtMin(avgTotal)} sub="total sleep" tone={avgTotal >= 420 ? "ok" : "warn"} />
          </div>
          {(() => {
            // Bars are scaled against the longest night in the window, so a 6h
            // night reads visibly shorter than a 9h one. Segments stay
            // proportional inside each bar.
            const maxNight = Math.max(...last7.map(s => s.deep + s.rem + s.light), 1);
            return last7.map((s, i) => {
              const total = s.deep + s.rem + s.light || 1;
              return (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:7 }}>
                  <div className="num" style={{ fontSize:10, color:T.ink3, width:44, textAlign:"right" }}>{fmtISO(s.date)}</div>
                  <div style={{ flex:1, height:13, borderRadius:99, overflow:"hidden", background:T.lineDim }}>
                    <div style={{ width:`${(total/maxNight)*100}%`, height:"100%", display:"flex", borderRadius:99, overflow:"hidden" }}>
                      <div style={{ width:`${(s.deep/total)*100}%`, background:"#4f46e5" }} title={`deep ${s.deep}m`} />
                      <div style={{ width:`${(s.rem/total)*100}%`, background:T.accent }} title={`REM ${s.rem}m`} />
                      <div style={{ width:`${(s.light/total)*100}%`, background:"#6f8bd6" }} title={`light ${s.light}m`} />
                    </div>
                  </div>
                  <div className="num" style={{ fontSize:10, color: total >= 420 ? T.ok : T.ink3, width:48 }}>{fmtMin(total)}</div>
                </div>
              );
            });
          })()}
          <div style={{ display:"flex", gap:14, marginTop:12, paddingTop:10, borderTop:`1px solid ${T.lineDim}` }}>
            {[["#4f46e5","Deep"],[T.accent,"REM"],["#6f8bd6","Light"]].map(([c, l]) => (
              <span key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:10, color:T.ink3 }}>
                <span style={{ width:9, height:9, borderRadius:3, background:c }} />{l}
              </span>
            ))}
          </div>
        </Card>
      </Sec>

      <div className="split-even">
        <Sec title="Recovery vs load" sub="HRV falls when acute load spikes — that lag is the signal">
          <Card pad={16}>
            <DualLine points={overlay} aKey="atl" bKey="hrv" aColor={T.bad} bColor={T.accent}
              aLabel="ATL — fatigue" bLabel="HRV — recovery" height={200} />
          </Card>
        </Sec>

        <Sec title="Readiness history" sub="Last 30 days, same formula as the daily score">
          <Card pad={16}>
            {readinessSeries.length < 2 ? <Empty>Not enough data yet.</Empty> : <>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                <span className="num" style={{ fontSize:14, fontWeight:800, color:T.ink }}>
                  avg {(readinessSeries.reduce((s, o) => s + o.val, 0) / readinessSeries.length).toFixed(1)}/10
                </span>
                <span style={{ fontSize:10.5, color:T.ink3 }}>{readinessSeries.length} days</span>
              </div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:3, height:110 }}>
                {readinessSeries.map((s, i) => (
                  <div key={i} title={`${s.date} — ${s.val}/10`} style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"flex-end", height:"100%" }}>
                    <div style={{ height:`${(s.val/10)*100}%`, background:TONE[toneOf(s.val, 7, 4)],
                                  borderRadius:"3px 3px 1px 1px", opacity: i === readinessSeries.length-1 ? 1 : 0.7 }} />
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:14, marginTop:12, fontSize:10, color:T.ink3, flexWrap:"wrap" }}>
                {[["ok","7–10 push"],["warn","4–6 smart"],["bad","1–3 rest"]].map(([t, l]) => (
                  <span key={l} style={{ display:"flex", alignItems:"center", gap:5 }}>
                    <span style={{ width:9, height:9, borderRadius:3, background:TONE[t] }} />{l}
                  </span>
                ))}
              </div>
            </>}
          </Card>
        </Sec>
      </div>
    </div>
  );
}

function CompositionPanel() {
  const [bfEntries, setBfEntries] = useState(BF_FALLBACK);
  const [bfStatus, setBfStatus] = useState("loading");

  useEffect(() => {
    let alive = true;
    fetch(SHEET_URL)
      .then(r => r.text())
      .then(csv => { if (!alive) return; setBfEntries(parseSheetBf(csv)); setBfStatus("live"); })
      .catch(() => { if (alive) setBfStatus("fallback"); });
    return () => { alive = false; };
  }, []);

  const weights = HEALTH_DATA.weight;
  const latestWeight = weights[weights.length - 1];
  const wVals = weights.map(w => w[1]);
  const latestVo2 = HEALTH_DATA.vo2max[HEALTH_DATA.vo2max.length - 1];
  const fa = HEALTH_DATA.fitnessAge;

  // Scale readings (Renpho → Garmin, written by body.py) are the live series;
  // the Google Sheet is kept as history from before the scale. Same date →
  // the scale wins. Each scale row carries its own weight, so lean mass is
  // computed from the weigh-in the fat % came from, not whatever weight is newest.
  const scale = HEALTH_DATA.body || [];
  const bfSeries = (() => {
    const byDate = {};
    for (const e of bfEntries) byDate[e.date] = { date:e.date, bf:e.bf, kg:null };
    for (const r of scale) if (r.fat != null) byDate[r.date] = { date:r.date, bf:r.fat, kg:r.kg };
    return Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));
  })();
  const latestBf = bfSeries.length ? bfSeries[bfSeries.length - 1] : null;
  const firstBf = bfSeries.length ? bfSeries[0] : null;
  const leanKg = latestBf ? (latestBf.kg ?? latestWeight?.[1]) : null;
  const leanMass = latestBf && leanKg ? (leanKg * (1 - latestBf.bf / 100)).toFixed(1) : null;
  // Bioimpedance swings 1–2 points with hydration, so a single morning means
  // little — the 7-reading mean is the number to steer by.
  const recent = bfSeries.slice(-7);
  const bfAvg = recent.length >= 3 ? (recent.reduce((a, e) => a + e.bf, 0) / recent.length).toFixed(1) : null;
  const lastScale = scale.length ? scale[scale.length - 1] : null;

  return (
    <div>
      {/* BIO AGE HERO */}
      <Card pad={0} lift={false} style={{ marginBottom:20, overflow:"hidden" }}>
        <div style={{ display:"flex", gap:22, alignItems:"center", flexWrap:"wrap", padding:"20px 22px",
                      background:`linear-gradient(135deg, ${T.accentBg}, transparent 62%)` }}>
          <div style={{ textAlign:"center", minWidth:96 }}>
            <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>BIO AGE</div>
            <div className="num" style={{ fontSize:46, fontWeight:800, color:T.accentIn, lineHeight:1.05, letterSpacing:"-0.03em" }}>{fa.bio}</div>
            <div style={{ fontSize:10.5, color:T.ink3 }}>vs {fa.chrono} chronological</div>
          </div>
          <div style={{ flex:1, minWidth:220 }}>
            <div style={{ fontSize:15, fontWeight:700, color:T.ink }}>
              {(fa.chrono - fa.bio).toFixed(1)} years younger than the calendar
            </div>
            <div style={{ fontSize:12, color:T.ink2, marginTop:7, lineHeight:1.8 }}>
              Garmin VO₂max <strong style={{ color:T.ink }}>{fa.vo2max}</strong> · resting HR <strong style={{ color:T.ink }}>{fa.rhr} bpm</strong> · BMI <strong style={{ color:T.ink }}>{fa.bmi}</strong>
            </div>
          </div>
        </div>
      </Card>

      <div className="split-even">
        <Sec title="Weight" sub={`${weights.length} readings · last ${latestWeight[0]}`}>
          <Card pad={16}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12, gap:12, flexWrap:"wrap" }}>
              <div>
                <div className="num" style={{ fontSize:30, fontWeight:800, color:T.ink, letterSpacing:"-0.02em" }}>
                  {latestWeight[1]}<span style={{ fontSize:14, fontWeight:600, color:T.ink3, marginLeft:4 }}>kg</span>
                </div>
                <div style={{ fontSize:10.5, color:T.ink3, marginTop:2 }}>last logged {latestWeight[0]}</div>
              </div>
              <div className="num" style={{ textAlign:"right", fontSize:11.5, color:T.ink2 }}>
                <div>range {Math.min(...wVals).toFixed(1)}–{Math.max(...wVals).toFixed(1)} kg</div>
                <div style={{ fontSize:10.5, color:T.ink3, marginTop:2 }}>race target 72–73 kg</div>
              </div>
            </div>
            <Sparkline data={weights} color={T.info} height={110} fmt={v => v.toFixed(1)} />
          </Card>
        </Sec>

        <Sec title="Body fat" right={
          <span style={{ color: lastScale || bfStatus === "live" ? T.ok : T.ink3 }}>
            {lastScale ? `● scale · ${lastScale.date}`
              : bfStatus === "loading" ? "⟳ fetching sheet…" : bfStatus === "live" ? "● live from Google Sheet" : "○ cached (sheet unavailable)"}
          </span>
        }>
          <Card pad={16}>
            <div className="grid g3" style={{ marginBottom:14 }}>
              <Stat pad={12} label="Latest" value={latestBf ? `${latestBf.bf}%` : "—"}
                sub={latestBf ? (bfAvg ? `${latestBf.date} · 7-reading avg ${bfAvg}%` : latestBf.date) : ""} tone="ok" />
              {leanMass && <Stat pad={12} label="Lean mass" value={leanMass} unit="kg"
                sub={latestBf?.kg != null ? "from the same weigh-in" : "est. from last weight"} tone="ok" />}
              {firstBf && latestBf && (
                <Stat pad={12} label={`Since ${firstBf.date.slice(0,7)}`}
                  value={`${latestBf.bf <= firstBf.bf ? "↓" : "↑"} ${Math.abs(latestBf.bf - firstBf.bf).toFixed(1)}%`}
                  sub={`${firstBf.bf}% → ${latestBf.bf}%`} tone={latestBf.bf <= firstBf.bf ? "ok" : "warn"} />
              )}
            </div>
            {bfSeries.length > 1 && <Sparkline data={bfSeries} color={T.ok} height={110} fmt={v => v.toFixed(1)} />}
            <div style={{ fontSize:10, color:T.ink3, marginTop:8, lineHeight:1.5 }}>
              Scale readings via Garmin; earlier history from the Google Sheet, where values outside 9–20% are excluded as outliers.
            </div>
          </Card>
        </Sec>
      </div>

      <Sec title="VO₂max" sub="Garmin running estimate vs lab CPET">
        <Card pad={16}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:14, marginBottom:12, flexWrap:"wrap" }}>
            <div>
              <div className="num" style={{ fontSize:30, fontWeight:800, color:T.run, letterSpacing:"-0.02em" }}>
                {latestVo2[1]}<span style={{ fontSize:13, fontWeight:600, color:T.ink3, marginLeft:5 }}>mL/kg/min</span>
              </div>
              <div style={{ fontSize:10.5, color:T.ink3, marginTop:2 }}>Garmin estimate · {latestVo2[0]}</div>
            </div>
            <div style={{ textAlign:"right", fontSize:11, color:T.ink2, lineHeight:1.9 }}>
              <div>Elite for 35M: &gt;55 <span style={{ color:T.ok }}>✓</span></div>
              <div>Hyrox sub-75: 50+ <span style={{ color:T.ok }}>✓</span></div>
            </div>
          </div>
          <Sparkline data={HEALTH_DATA.vo2max} color={T.run} height={100} />
          <Note tone="ok" icon="🏆">
            <strong>Lab CPET (Nov 2024): 60 ml/kg/min</strong> — 152% of predicted, classified EXCELLENT. The Garmin figure runs conservative.
          </Note>
        </Card>
      </Sec>
    </div>
  );
}

function ReferencePanel() {
  const zones = [
    { z:"E", name:"Top / VO₂max",        hr:">167",    w:">262W",     tone:"bad" },
    { z:"D", name:"Development",         hr:"146–167", w:"206–262W",  tone:"warn" },
    { z:"C", name:"Intensive endurance", hr:"132–146", w:"154–206W",  tone:"warn" },
    { z:"B", name:"Extensive endurance", hr:"115–132", w:"112–154W",  tone:"ok" },
    { z:"A", name:"Compensation",        hr:"<115",    w:"<112W",     tone:"mute" },
  ];
  return (
    <div className="split-even">
      <Sec title="HR training zones" sub="From CPET, Nov 2024">
        <Card pad={16}>
          {zones.map(z => (
            <div key={z.z} style={{ display:"flex", alignItems:"center", gap:11, padding:"9px 11px", marginBottom:6,
              background:TONE_BG[z.tone], border:`1px solid ${TONE[z.tone]}2e`, borderRadius:9 }}>
              <div style={{ width:26, height:26, borderRadius:"50%", background:TONE[z.tone], color:T.bg,
                            fontSize:11, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{z.z}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:700, color:TONE[z.tone] }}>{z.name}</div>
                <div className="num" style={{ fontSize:10.5, color:T.ink3 }}>HR {z.hr} bpm · {z.w}</div>
              </div>
            </div>
          ))}
          <Note tone="mute">Adjust: <strong>+10 running</strong> · <strong>+5 walking</strong> · <strong>−10 swimming</strong>.</Note>
        </Card>
      </Sec>

      <Sec title="Athlete profile" sub="Fixed reference values">
        <Card pad={16}>
          {[
            ["Age / height / weight", "35 · 176 cm · ~75 kg"],
            ["Lab VO₂max (CPET 2024)", "60 mL/kg/min — excellent"],
            ["HRV baseline", `${hrvBaseline} ms (rolling weekly)`],
            ["Resting HR range", "40–46 bpm"],
            ["Devices", "Garmin Epix 2 Pro · HRM-Pro Plus"],
            ["Previous race", `${PREV_RACE.name} · ${PREV_RACE.label} · ${PREV_RACE.result}`],
            [RACE.result && TODAY >= RACE.dateISO ? "Last race" : "Next race",
             RACE.result && TODAY >= RACE.dateISO
               ? `${RACE.name} · ${RACE.label} · ${RACE.result} (target ${RACE.target})`
               : `${RACE.name} · ${RACE.label} · target ${RACE.target}`],
          ].map(([k, v], i, arr) => (
            <div key={k} style={{ display:"flex", justifyContent:"space-between", gap:12, padding:"10px 0",
              borderBottom: i < arr.length - 1 ? `1px solid ${T.lineDim}` : "none" }}>
              <span style={{ fontSize:11.5, color:T.ink3 }}>{k}</span>
              <span style={{ fontSize:11.5, color:T.ink, fontWeight:600, textAlign:"right" }}>{v}</span>
            </div>
          ))}
        </Card>
      </Sec>
    </div>
  );
}

// Protein bands in g per kg body weight. 1.6 is the usual floor for an athlete
// training most days; below 1.2 is under-fuelling recovery.
const PROTEIN_OK = 1.6, PROTEIN_WARN = 1.2;

function NutritionPanel() {
  const rows = HEALTH_DATA.nutrition || [];
  // Today's diary is still being filled in, so it is shown but never averaged.
  const localToday = new Date().toLocaleDateString("sv-SE");
  const done = rows.filter(r => r.date < localToday);
  const todayRow = rows.find(r => r.date === localToday);

  if (!rows.length) {
    return (
      <Card pad={16}>
        <Empty>
          No MyFitnessPal data yet.<br />
          Connect it from the <strong style={{ color:T.ink2 }}>Sync</strong> panel at the foot of Today (🍎 MyFitnessPal).
        </Empty>
      </Card>
    );
  }

  const last = (n) => done.filter(r => daysAgo(r.date) <= n && daysAgo(r.date) >= 1);
  const wk = last(7);
  const avg = (arr, k) => { const v = arr.map(r => r[k]).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const kcal7 = avg(wk, "kcal"), goal7 = avg(wk, "goal");
  const p7 = avg(wk, "protein"), c7 = avg(wk, "carbs"), f7 = avg(wk, "fat");
  const weights = HEALTH_DATA.weight;
  const kg = weights.length ? weights[weights.length - 1][1] : null;
  const pPerKg = p7 != null && kg ? p7 / kg : null;
  const kcalTone = kcal7 == null || !goal7 ? "ink" : Math.abs(kcal7 - goal7) / goal7 <= 0.1 ? "ok" : "warn";
  const macroKcal = (p7 || 0) * 4 + (c7 || 0) * 4 + (f7 || 0) * 9;
  const share = (g, per) => (macroKcal ? Math.round((g * per / macroKcal) * 100) : 0);
  const recent = [...rows].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 14);
  const maxKcal = Math.max(...recent.map(r => Math.max(r.kcal || 0, r.goal || 0)), 1);
  const logged14 = last(14).length;

  return (
    <div>
      <div className="grid g4" style={{ marginBottom:20 }}>
        <Stat label="Calories · 7d avg" value={kcal7 != null ? Math.round(kcal7) : "—"} unit="kcal"
          sub={goal7 ? `goal ${Math.round(goal7)} · ${kcal7 >= goal7 ? "+" : "−"}${Math.abs(Math.round(kcal7 - goal7))}` : `${wk.length} days logged`}
          tone={kcalTone} />
        <Stat label="Protein · 7d avg" value={p7 != null ? Math.round(p7) : "—"} unit="g"
          sub={pPerKg != null ? `${pPerKg.toFixed(1)} g/kg · target ≥${PROTEIN_OK}` : ""}
          tone={pPerKg == null ? "ink" : toneOf(pPerKg, PROTEIN_OK, PROTEIN_WARN)} />
        <Stat label="Carbs · 7d avg" value={c7 != null ? Math.round(c7) : "—"} unit="g"
          sub={c7 != null && kg ? `${(c7 / kg).toFixed(1)} g/kg · ${share(c7, 4)}% of kcal` : ""} />
        <Stat label="Fat · 7d avg" value={f7 != null ? Math.round(f7) : "—"} unit="g"
          sub={f7 != null ? `${share(f7, 9)}% of kcal` : ""} />
      </div>

      <div className="split-even">
        <Sec title="Calories in" sub={`${done.length} days logged · ${logged14} of the last 14`}>
          <Card pad={16}>
            {done.length > 1
              ? <Sparkline data={done.map(r => [r.date, r.kcal])} color={T.accent} height={120} fmt={v => Math.round(v)} />
              : <Empty>Needs two logged days for a trend.</Empty>}
            {todayRow && (
              <Note tone="mute" icon="🍽">
                Today so far: <strong style={{ color:T.ink }}>{todayRow.kcal} kcal</strong> · P{todayRow.protein} C{todayRow.carbs} F{todayRow.fat}
                {todayRow.goal ? ` · ${Math.max(0, todayRow.goal - todayRow.kcal)} left` : ""}
              </Note>
            )}
          </Card>
        </Sec>

        <Sec title="Protein" sub={kg ? `g per kg at ${kg} kg · band ${PROTEIN_WARN}–${PROTEIN_OK}+` : "grams per day"}>
          <Card pad={16}>
            {done.length > 1
              ? <Sparkline data={done.map(r => [r.date, kg ? r.protein / kg : r.protein])} color={T.ok} height={120}
                  fmt={v => (kg ? v.toFixed(1) : Math.round(v))} />
              : <Empty>Needs two logged days for a trend.</Empty>}
          </Card>
        </Sec>
      </div>

      <Sec title="Last 14 days" sub="Bar = calories eaten; tick = MyFitnessPal goal">
        <Card pad={16}>
          {recent.map(r => {
            const tone = !r.goal ? "accent" : Math.abs(r.kcal - r.goal) / r.goal <= 0.1 ? "ok" : "warn";
            const isToday = r.date === localToday;
            return (
              <div key={r.date} style={{ display:"flex", alignItems:"center", gap:10, padding:"6px 0", borderBottom:`1px solid ${T.lineDim}` }}>
                <span className="num" style={{ width:52, fontSize:11, color: isToday ? T.ink3 : T.ink2, flexShrink:0 }}>
                  {isToday ? "today" : fmtISO(r.date)}
                </span>
                <div style={{ flex:1, position:"relative", display:"flex" }}>
                  <Bar value={pct(r.kcal, maxKcal)} tone={isToday ? "mute" : tone} height={8} />
                  {r.goal && <div style={{ position:"absolute", top:-3, bottom:-3, width:2, borderRadius:1, background:T.ink2,
                    left:`calc(${pct(r.goal, maxKcal)}% - 1px)` }} />}
                </div>
                <span className="num" style={{ width:62, textAlign:"right", fontSize:11.5, fontWeight:700, color:T.ink, flexShrink:0 }}>{r.kcal}</span>
                <span className="num" style={{ width:118, textAlign:"right", fontSize:10.5, color:T.ink3, flexShrink:0 }}>
                  P{r.protein} · C{r.carbs} · F{r.fat}
                </span>
              </div>
            );
          })}
        </Card>
      </Sec>
    </div>
  );
}

function BodyView({ ana }) {
  const [tab, setTab] = useState("recovery");
  return (
    <div className="fade">
      <SubNav items={[["recovery","RECOVERY"],["composition","COMPOSITION"],["nutrition","NUTRITION"],["reference","REFERENCE"]]} value={tab} onChange={setTab} />
      {tab === "recovery" && <RecoveryPanel ana={ana} />}
      {tab === "composition" && <CompositionPanel />}
      {tab === "nutrition" && <NutritionPanel />}
      {tab === "reference" && <ReferencePanel />}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   RACE — targets · sessions · trends
   ═══════════════════════════════════════════════════════════════════════════ */
// ── Athens, as it was planned ────────────────────────────────────────────
// Kept verbatim so the Athens retrospective keeps grading itself against the
// plan it was actually built on. RaceResult takes these as props; do not
// repoint them at the next race.
const ATHENS_BUDGET = [
  { part:"8 × 1 km runs",  target:36*60+48, note:"4:36 per km, every km" },
  { part:"8 × stations",   target:28*60+30, note:"including sled work" },
  { part:"Roxzone",        target: 4*60+22, note:"jog every transition" },
];
// Where the five minutes from Riga (1:14:56) were meant to come from.
// `station` ties a row to its official station name so the delivered saving
// can be measured instead of asserted — null means it is not one station.
const ATHENS_GAINS = [
  { name:"Runs",      sec:122, station:null,                        how:"8 × 4:36 instead of drifting past 5:00" },
  { name:"Roxzone",   sec: 56, station:"__roxzone",                 how:"jog every transition, no walking" },
  { name:"Sled pull", sec: 38, station:"Sled Pull 50 m",            how:"pure technique — hand-over-hand rhythm" },
  { name:"Burpee BJ", sec: 36, station:"Burpee Broad Jump 80 m",    how:"6×20m blocks at 68s, rhythm over power" },
  { name:"Ski erg",   sec: 31, station:"Ski Erg 1000 m",            how:"TT already at 3:54, so 4:08 is ~85% effort" },
  { name:"Row",       sec: 31, station:"Row 1000 m",                how:"hold 2:05/500m off tired legs" },
  { name:"Lunges",    sec:  9, station:"Sandbag Lunge 100 m",       how:"stop resetting mid-lane" },
];

// ── Copenhagen · the sub-65 budget ───────────────────────────────────────
// Built from the Athens official splits, not from a round number. Sums to
// 1:05:39 against a 1:05:00 goal, and that 39s shortfall is deliberate and
// visible: on 9 Oct two premises were corrected by the athlete. Roxzone was
// priced on a weekly transition circuit that his gym cannot host, and ski on
// a 24s gap between 3:54 fresh and 4:18 raced that turns out to be mostly the
// walk from the arc to the machine. The rest has to come from running, which
// is where the field says it is anyway (top 27.7%, his worst block). HYROX rounds each split independently, so
// the Athens column of any comparison sums 8s past its official finish and
// this one carries the same slop — see raceSummary's roundingGap.
const RACE_BUDGET = [
  { part:"8 × 1 km runs",  target:33*60+22, note:"R1 4:40, then 4:06 per km" },
  { part:"8 × stations",   target:27*60+17, note:"sled pull and wall balls now lead; ski re-priced" },
  { part:"Roxzone",        target: 5*60+ 0, note:"0:37 a transition, execution only" },
];
// Ranked by field position at Athens, not by how slow each element feels.
// Running (top 27.7%) carries 110 of the 232 seconds on its own. Ski stays on
// the list at a reduced number: every competitor crosses the same arcs, so
// top 29.8% is a real weakness even though the 24s was never free.
const RACE_GAINS = [
  { name:"Runs",      sec:110, station:null,                        how:"4:06/km after R1, down from a 4:18 average" },
  { name:"Roxzone",   sec: 47, station:"__roxzone",                 how:"execution only — his gym has no distance between stations, so there is nothing to rehearse. Riga was 5:18 untrained" },
  { name:"Ski erg",   sec: 10, station:"Ski Erg 1000 m",            how:"the clock runs from arc to arc, so ~20s of 4:18 is reaching the machine and leaving it. Real erg speed is the only lever" },
  { name:"Sled pull", sec: 19, station:"Sled Pull 50 m",            how:"6–8×25m heavy, hand-over-hand, every Friday" },
  { name:"Wall balls",sec: 15, station:"Wall Balls 100",            how:"recover Riga's 4:06 — compromised sets, never fresh" },
  { name:"Lunges",    sec: 11, station:"Sandbag Lunge 100 m",       how:"4×50m unbroken, plus the 1:04 lunge exit drill" },
  { name:"Row",       sec:  8, station:"Row 1000 m",                how:"defend top 11% — compromised rows inside run sets" },
  { name:"Burpee BJ", sec:  6, station:"Burpee Broad Jump 80 m",    how:"maintenance only, it already gained 1:30" },
  { name:"Sled push", sec:  6, station:"Sled Push 50 m",            how:"technique — Riga was 2:16, so this is lost ground" },
];
const STATION_TARGETS = [
  { label:"Ski erg 1000m",  station:"Ski Erg 1000 m",     prev:"4:18", target:"4:08" },
  { label:"Sled pull 50m",  station:"Sled Pull 50 m",     prev:"3:51", target:"3:32" },
  { label:"Wall balls 100", station:"Wall Balls 100",     prev:"4:27", target:"4:12" },
  { label:"Roxzone",        station:"__roxzone",          prev:"5:47", target:"5:00" },
];

/* ── Reading a race back out of HYROX_DATA ────────────────────────────────
   Both races store their splits once, in HYROX_DATA[...].official. Every
   comparison below is derived from there so the numbers can never drift out
   of sync with the session detail view.
   Segment totals come from HYROX's own published figures where they exist,
   because those are what the field ranks are computed against. HYROX rounds
   every split independently, so the three buckets sum a handful of seconds
   past the finish time (Athens +8s, Riga +7s) — disclosed in the UI rather
   than papered over by deriving one bucket as the residual, which would make
   the arithmetic close but disagree with the official sheet and its ranks. */
function raceSummary(hyroxId) {
  const s = hyroxId && HYROX_DATA[hyroxId];
  const o = s && s.official;
  if (!o || !o.runs || !o.stations) return null;
  const f = o.field || null;
  const runs = o.runs.map(r => r.time);
  const stations = o.stations.map(st => ({ name:st.name, t:st.time, rank:st.rank ?? null, top:st.top ?? null }));
  // Published total first, sum of splits as the fallback.
  const runTotal = (f && f.running && f.running.time) || runs.reduce((a, b) => a + b, 0);
  const stationTotal = (f && f.stations && f.stations.time) || stations.reduce((a, b) => a + b.t, 0);
  const roxzone = (o.roxzone && o.roxzone.time) != null
    ? o.roxzone.time
    : o.finishTime - runs.reduce((a, b) => a + b, 0) - stations.reduce((a, b) => a + b.t, 0);
  const byStation = {};
  stations.forEach(st => { byStation[st.name] = st.t; });
  return {
    finish: o.finishTime, runs, runTotal, stations, stationTotal, roxzone,
    byStation, field:f, runRanks:o.runs.map(r => ({ rank:r.rank ?? null, top:r.top ?? null })),
    // How far the published buckets overshoot the finish, so the UI can say so.
    roundingGap: runTotal + stationTotal + roxzone - o.finishTime,
    overallRank:o.overallRank ?? null, agRank:o.agRank ?? null, ageGroup:o.ageGroup ?? null,
  };
}

// "1:10:00" / "4:36" → seconds.
const parseClock = (str) => String(str || "").split(":").reduce((a, b) => a * 60 + Number(b), 0);

// mm:ss under an hour, h:mm:ss over it. Race segments are minutes; the finish
// is not, and printing it as 69:23 reads as a different number entirely.
const fmtAuto = (s) => (s >= 3600 ? fmtHMS(s) : fmtMMSS(s));

// Signed mm:ss, with the sign carrying the meaning: negative = faster.
const fmtDelta = (sec) => `${sec > 0 ? "+" : sec < 0 ? "−" : "±"}${fmtMMSS(Math.abs(sec))}`;
// For a duration, faster is better — so a negative delta is the good tone.
const deltaTone = (sec, dead = 3) => (sec < -dead ? "ok" : sec > dead ? "bad" : "mute");

/* ── After the race: the same page, looking backwards ─────────────────────
   Every panel here answers a question the TARGETS tab asked before the race,
   with the official splits instead of an estimate: did the budget hold, did
   the identified gains actually show up, and which station is next. */
function RaceResult({ ana, race = ATHENS, prev: prevRace = RIGA, budget: budgetPlan = ATHENS_BUDGET, gains: gainPlan = ATHENS_GAINS }) {
  const now = raceSummary(race.hyroxId);
  const prev = raceSummary(prevRace.hyroxId);
  if (!now) return null;

  const targetSec = parseClock(race.target);
  const vsTarget = now.finish - targetSec;
  const vsPrev = prev ? now.finish - prev.finish : null;
  const beat = vsTarget <= 0;

  // Plan (budget) against what the race actually cost.
  const actualByPart = [now.runTotal, now.stationTotal, now.roxzone];
  const budget = budgetPlan.map((b, i) => ({ ...b, actual:actualByPart[i], delta:actualByPart[i] - b.target }));
  const maxBudget = Math.max(...budget.map(b => Math.max(b.actual, b.target)));

  // Identified gains: what was predicted vs what the clock says was delivered.
  const savedFor = (station) => {
    if (!prev) return null;
    if (station === null) return prev.runTotal - now.runTotal;
    if (station === "__roxzone") return prev.roxzone - now.roxzone;
    if (prev.byStation[station] == null || now.byStation[station] == null) return null;
    return prev.byStation[station] - now.byStation[station];
  };
  const gains = gainPlan.map(g => ({ ...g, got:savedFor(g.station) })).filter(g => g.got != null);
  const maxGain = Math.max(1, ...gains.map(g => Math.abs(g.got)), ...gains.map(g => g.sec));

  // Every station, both races, sorted by where the time actually moved.
  const stationRows = prev
    ? now.stations
        .filter(st => prev.byStation[st.name] != null)
        .map(st => ({ name:st.name, prev:prev.byStation[st.name], now:st.t, delta:st.t - prev.byStation[st.name] }))
        .sort((a, b) => a.delta - b.delta)
    : [];
  const maxStationRow = Math.max(1, ...stationRows.map(r => Math.max(r.prev, r.now)));

  const runAvg = now.runTotal / now.runs.length;
  const runAvgAfterFirst = now.runs.length > 1
    ? (now.runTotal - now.runs[0]) / (now.runs.length - 1) : runAvg;
  const fastRun = Math.min(...now.runs), slowRun = Math.max(...now.runs);
  // Excluding R1, which carries the corral walk-up in every HYROX race.
  const fade = now.runs[now.runs.length - 1] - Math.min(...now.runs.slice(1));

  return (
    <div>
      {/* result hero */}
      <Card pad={0} lift={false} style={{ marginBottom:20, overflow:"hidden" }}>
        <div style={{ padding:"22px", background:`linear-gradient(135deg, ${beat ? T.okBg : T.warnBg}, transparent 62%)` }}>
          <div style={{ display:"flex", gap:22, alignItems:"center", flexWrap:"wrap" }}>
            <div>
              <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.18em", color:T.ink3 }}>
                {race.name} · {race.label} · OFFICIAL
              </div>
              <div className="num" style={{ display:"flex", alignItems:"baseline", gap:10, marginTop:4 }}>
                <span style={{ fontSize:52, fontWeight:800, color:beat ? T.ok : T.ink, lineHeight:1, letterSpacing:"-0.04em" }}>
                  {fmtHMS(now.finish)}
                </span>
                <span style={{ fontSize:15, fontWeight:700, color:T.ink3 }}>finish</span>
              </div>
              <div style={{ fontSize:11.5, color:T.ink2, marginTop:7 }}>
                {beat ? `Target ${race.target} beaten by ${fmtMMSS(Math.abs(vsTarget))}.`
                      : `${fmtMMSS(vsTarget)} over the ${race.target} target.`}
                {vsPrev != null && ` ${fmtMMSS(Math.abs(vsPrev))} ${vsPrev < 0 ? "faster" : "slower"} than ${prevRace.name.replace("HYROX ", "")} (${prevRace.result}).`}
              </div>
            </div>
            <div style={{ marginLeft:"auto", display:"flex", gap:20 }}>
              {now.overallRank != null && (
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>OVERALL</div>
                  <div className="num" style={{ fontSize:34, fontWeight:800, color:T.ink, letterSpacing:"-0.03em" }}>#{now.overallRank}</div>
                </div>
              )}
              {now.agRank != null && (
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>AG {now.ageGroup || ""}</div>
                  <div className="num" style={{ fontSize:34, fontWeight:800, color:T.accentIn, letterSpacing:"-0.03em" }}>#{now.agRank}</div>
                </div>
              )}
              {now.field && (
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>OF {now.field.size}</div>
                  <div className="num" style={{ fontSize:34, fontWeight:800, color:T.ok, letterSpacing:"-0.03em" }}>
                    {now.field.overall.top}%
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid g4" style={{ marginBottom:20 }}>
        <Stat label="vs target" value={fmtDelta(vsTarget)} sub={`target ${race.target}`} tone={deltaTone(vsTarget, 0)} accentBar />
        <Stat label={`vs ${prevRace.name.replace("HYROX ", "")}`} value={vsPrev != null ? fmtDelta(vsPrev) : "—"}
          sub={`${prevRace.label} · ${prevRace.result}`} tone={vsPrev != null ? deltaTone(vsPrev, 0) : "mute"} accentBar />
        <Stat label="Run average" value={fmtMMSS(runAvgAfterFirst)} sub={`R2–R8 · ${fmtMMSS(runAvg)} incl. R1 start`} tone="warn" accentBar />
        <Stat label="Run fade" value={fade === 0 ? "none" : fmtDelta(fade)}
          sub={`last run vs best of R2–R8 · range ${fmtMMSS(fastRun)}–${fmtMMSS(slowRun)}`}
          tone={fade <= 5 ? "ok" : "warn"} accentBar />
      </div>

      <div className="split-even">
        <Sec title="Race-day budget · plan vs actual" sub={`Planned ${fmtHMS(budget.reduce((s, b) => s + b.target, 0))} · ran ${fmtHMS(now.finish)}`}>
          <Card pad={16}>
            {budget.map((b, i) => (
              <div key={i} style={{ marginBottom:13 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:8, marginBottom:5 }}>
                  <span style={{ fontSize:12, fontWeight:700, color:T.ink }}>{b.part}</span>
                  <span className="num" style={{ fontSize:11, fontWeight:700, color:TONE[deltaTone(b.delta)] }}>{fmtDelta(b.delta)}</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:3 }}>
                  <span style={{ fontSize:9.5, color:T.ink3, minWidth:36 }}>plan</span>
                  <Bar value={pct(b.target, maxBudget)} tone="mute" height={9} radius={4} />
                  <span className="num" style={{ fontSize:10.5, color:T.ink3, minWidth:46, textAlign:"right" }}>{fmtMMSS(b.target)}</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <span style={{ fontSize:9.5, fontWeight:700, color:T.ink2, minWidth:36 }}>ran</span>
                  <Bar value={pct(b.actual, maxBudget)} tone={deltaTone(b.delta)} height={14} radius={5} />
                  <span className="num" style={{ fontSize:12.5, fontWeight:800, color:T.ink, minWidth:46, textAlign:"right" }}>{fmtMMSS(b.actual)}</span>
                </div>
              </div>
            ))}
            <Note tone={budget[2].delta > 30 ? "warn" : "ok"}>
              {budget[0].delta < 0 && budget[1].delta <= 5
                ? `The running came in ${fmtMMSS(Math.abs(budget[0].delta))} under plan and the stations landed within ${fmtMMSS(Math.abs(budget[1].delta))} of it. `
                : ""}
              Roxzone was the only bucket over budget, by {fmtMMSS(Math.abs(budget[2].delta))}.
            </Note>
          </Card>
        </Sec>

        <Sec title="Predicted gains vs delivered" sub={`Planned −${fmtMMSS(gainPlan.reduce((s, g) => s + g.sec, 0))} · delivered ${fmtDelta(vsPrev ?? 0)}`}>
          <Card pad={16}>
            {gains.map((g, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:9 }}>
                <div style={{ minWidth:72, fontSize:11.5, fontWeight:700, color:T.ink }}>{g.name}</div>
                <div style={{ flex:1, minWidth:50 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                    <Bar value={(g.sec / maxGain) * 100} tone="mute" height={7} radius={3} />
                    <span className="num" style={{ fontSize:9.5, color:T.ink3, minWidth:34, textAlign:"right" }}>−{fmtMMSS(g.sec)}</span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <Bar value={(Math.abs(g.got) / maxGain) * 100} tone={g.got > 0 ? "ok" : "bad"} height={12} radius={4} />
                    <span className="num" style={{ fontSize:11.5, fontWeight:800, color:TONE[g.got > 0 ? "ok" : "bad"], minWidth:34, textAlign:"right" }}>
                      {g.got > 0 ? "−" : "+"}{fmtMMSS(Math.abs(g.got))}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ marginTop:6, paddingTop:10, borderTop:`1px solid ${T.lineDim}`, fontSize:10, color:T.ink3 }}>
              Thin bar = predicted saving · thick bar = what the clock gave back.
            </div>
          </Card>
        </Sec>
      </div>

      {now.field && (() => {
        const F = now.field;
        // Bars run in the direction of "better": length = share of the field
        // beaten, so the longest bar is the strongest discipline. Printing the
        // top-% next to a bar sized by top-% would have read backwards.
        const rows = [
          { label:"Overall",   d:F.overall,  time:now.finish },
          { label:"Stations",  d:F.stations, time:now.stationTotal, note:'HYROX calls this "Functional"' },
          { label:"Roxzone",   d:F.roxzone,  time:now.roxzone },
          { label:"Running",   d:F.running,  time:now.runTotal },
        ].filter(r => r.d);
        const best = rows.slice(1).reduce((a, b) => (a.d.top <= b.d.top ? a : b));
        const worst = rows.slice(1).reduce((a, b) => (a.d.top >= b.d.top ? a : b));
        return (
          <Sec title="Against the field" sub={`${F.size} finishers in the division · longer bar = more of the field beaten`}>
            <Card pad={16}>
              {rows.map((r, i) => {
                const beat = 100 - r.d.top;
                const tone = r.d.top <= 12 ? "ok" : r.d.top <= 22 ? "info" : "warn";
                return (
                  <div key={i} style={{ marginBottom:12, paddingBottom: i === 0 ? 12 : 0,
                    borderBottom: i === 0 ? `1px solid ${T.lineDim}` : "none" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:8, marginBottom:4 }}>
                      <span style={{ fontSize:12, fontWeight:700, color: i === 0 ? T.ink : T.ink2 }}>
                        {r.label}{r.note && <span style={{ fontSize:10, color:T.ink3, fontWeight:400 }}> · {r.note}</span>}
                      </span>
                      <span className="num" style={{ fontSize:11.5, fontWeight:700, color:T.ink3 }}>{fmtAuto(r.time)}</span>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                      <Bar value={beat} tone={tone} height={i === 0 ? 18 : 14} radius={5} />
                      <div className="num" style={{ fontSize:11, color:T.ink3, minWidth:66, textAlign:"right" }}>
                        #{r.d.rank}<span style={{ color:T.ink3 }}>/{F.size}</span>
                      </div>
                      <div className="num" style={{ fontSize:12, fontWeight:800, color:TONE[tone], minWidth:52, textAlign:"right" }}>
                        top {r.d.top}%
                      </div>
                    </div>
                  </div>
                );
              })}
              <Note tone="warn">
                Against the clock the running was the big win. Against the field it is the weakest
                block: <strong>{worst.label.toLowerCase()} top {worst.d.top}%</strong> versus{" "}
                <strong>{best.label.toLowerCase()} top {best.d.top}%</strong>. Read the stations
                block with care though — its top {best.d.top}% is an average, and one station sits
                well outside it (below).
              </Note>
            </Card>
          </Sec>
        );
      })()}

      {now.stations.some(st => st.top != null) && (() => {
        const ranked = now.stations.filter(st => st.top != null).sort((a, b) => a.top - b.top);
        const best = ranked[0], worst = ranked[ranked.length - 1];
        const blockTop = now.field ? now.field.stations.top : null;
        return (
          <Sec title="Stations against the field"
            sub={`Sorted strongest to weakest · the block as a whole is top ${blockTop}%`}>
            <Card pad={16}>
              {ranked.map((st, i) => {
                const beat = 100 - st.top;
                const tone = st.top <= 12 ? "ok" : st.top <= 22 ? "info" : "warn";
                return (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"6px 0" }}>
                    <div style={{ flex:"1 1 140px", minWidth:112, fontSize:11.5, fontWeight:600, color:T.ink }}>{st.name}</div>
                    <div className="num" style={{ fontSize:11, color:T.ink3, minWidth:42, textAlign:"right" }}>{fmtMMSS(st.t)}</div>
                    <div style={{ flex:"2 1 90px", minWidth:60 }}>
                      <Bar value={beat} tone={tone} height={13} radius={5} />
                    </div>
                    <div className="num" style={{ fontSize:10.5, color:T.ink3, minWidth:34, textAlign:"right" }}>#{st.rank}</div>
                    <div className="num" style={{ fontSize:11.5, fontWeight:800, color:TONE[tone], minWidth:50, textAlign:"right" }}>top {st.top}%</div>
                  </div>
                );
              })}
              <Note tone="warn">
                <strong>{best.name}</strong> is elite — #{best.rank} of {now.field ? now.field.size : "the field"},
                top {best.top}%. But the block average hides <strong>{worst.name.toLowerCase()}</strong> at
                top {worst.top}%, the single weakest element of the whole race — behind even the running block.
                Seven of eight stations sit at top {ranked[ranked.length - 2].top}% or better; this one is the outlier.
              </Note>
            </Card>
          </Sec>
        );
      })()}

      {now.runRanks && now.runRanks.some(r => r.rank != null) && (() => {
        const pts = now.runs.map((t, i) => ({ i:i+1, t, ...now.runRanks[i] })).filter(r => r.top != null);
        if (pts.length < 2) return null;
        const first = pts[0], last = pts[pts.length - 1];
        return (
          <Sec title="Run rank through the race" sub="Field position on each run — bar height is the share of the field beaten">
            <Card pad={16}>
              <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:120 }}>
                {pts.map((r, i) => {
                  const beat = 100 - r.top;
                  const h = ((beat - 50) / 45) * 78 + 20;   // 50–95% of the field mapped to the plot
                  const tone = r.top <= 15 ? "ok" : r.top <= 28 ? "info" : "warn";
                  return (
                    <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center",
                      justifyContent:"flex-end", height:"100%", minWidth:0 }}>
                      <div className="num" style={{ fontSize:10, fontWeight:700, color:TONE[tone] }}>#{r.rank}</div>
                      <div style={{ width:"100%", height:Math.max(12, h), background:TONE[tone], opacity:0.85,
                        borderRadius:"4px 4px 0 0", marginTop:4 }} />
                      <div className="num" style={{ fontSize:9, color:T.ink3, marginTop:4 }}>R{r.i}</div>
                      <div className="num" style={{ fontSize:8.5, color:T.ink3 }}>{fmtMMSS(r.t)}</div>
                    </div>
                  );
                })}
              </div>
              <Note tone="ok">
                R1 is the outlier — #{first.rank} (top {first.top}%), the only run outside the top third,
                and the one carrying the corral walk-up. From there the position climbs almost every
                run to #{last.rank} (top {last.top}%) on R8. Passing that many people late means the
                pacing was right; it also means the first run had time in it.
              </Note>
            </Card>
          </Sec>
        );
      })()}

      {stationRows.length > 0 && (
        <Sec title={`Station by station · ${prevRace.name.replace("HYROX ", "")} → ${race.name.replace("HYROX ", "")}`}
          sub={`Stations ${fmtMMSS(prev.stationTotal)} → ${fmtMMSS(now.stationTotal)} · ${fmtDelta(now.stationTotal - prev.stationTotal)}`}>
          <Card pad={16}>
            {stationRows.map((r, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0",
                borderBottom: i < stationRows.length - 1 ? `1px solid ${T.lineDim}` : "none" }}>
                <div style={{ flex:"1 1 150px", minWidth:120, fontSize:11.5, fontWeight:600, color:T.ink }}>{r.name}</div>
                <div className="num" style={{ fontSize:11, color:T.ink3, minWidth:40, textAlign:"right" }}>{fmtMMSS(r.prev)}</div>
                <div style={{ flex:"2 1 90px", minWidth:60 }}>
                  <Bar value={pct(r.now, maxStationRow)} tone={deltaTone(r.delta)} height={13} radius={5} />
                </div>
                <div className="num" style={{ fontSize:12.5, fontWeight:800, color:T.ink, minWidth:44, textAlign:"right" }}>{fmtMMSS(r.now)}</div>
                <div className="num" style={{ fontSize:11, fontWeight:700, color:TONE[deltaTone(r.delta)], minWidth:44, textAlign:"right" }}>{fmtDelta(r.delta)}</div>
              </div>
            ))}
          </Card>
        </Sec>
      )}

      <Sec title="Run splits" sub={`${fmtMMSS(now.runTotal)} total · ${fmtDelta(prev ? now.runTotal - prev.runTotal : 0)} vs ${prevRace.name.replace("HYROX ", "")}`}>
        <Card pad={16}>
          <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:110 }}>
            {now.runs.map((t, i) => {
              const h = ((t - fastRun) / (slowRun - fastRun || 1)) * 74 + 20;
              const tone = t === fastRun ? "ok" : t === slowRun ? "warn" : "info";
              return (
                <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", height:"100%", minWidth:0 }}>
                  <div className="num" style={{ fontSize:10, fontWeight:700, color:TONE[tone] }}>{fmtMMSS(t)}</div>
                  <div style={{ width:"100%", height:h, background:TONE[tone], opacity:0.85, borderRadius:"4px 4px 0 0", marginTop:4 }} />
                  <div className="num" style={{ fontSize:9, color:T.ink3, marginTop:4 }}>R{i+1}</div>
                </div>
              );
            })}
          </div>
          <Note tone="ok">
            R1 ({fmtMMSS(now.runs[0])}) carries the corral walk-up. Across R2–R8 the average was {fmtMMSS(runAvgAfterFirst)},
            and the last run ({fmtMMSS(now.runs[now.runs.length - 1])}) was the fastest of the race — the pacing plan held to the finish.
          </Note>
        </Card>
      </Sec>

      <Sec title="What Athens says about the next one"
        sub={now.field ? "Ordered by field position — where the rank is actually lost" : "Ranked by seconds still on the table"}>
        <div className="grid g3">
          <Card pad={14}>
            <Tag tone="warn">SKI ERG</Tag>
            <div className="num" style={{ fontSize:22, fontWeight:800, color:T.ink, marginTop:8 }}>
              {fmtMMSS(now.byStation["Ski Erg 1000 m"] || 0)}
              {(() => { const st = now.stations.find(x => x.name === "Ski Erg 1000 m");
                return st && st.top != null
                  ? <span style={{ fontSize:12, fontWeight:700, color:T.warn, marginLeft:7 }}>top {st.top}%</span> : null; })()}
            </div>
            <div style={{ fontSize:11, color:T.ink3, marginTop:4, lineHeight:1.5 }}>
              The weakest single element of the race, and the biggest gap between tested and raced:
              the 1000m TT on Jul 28 was <strong style={{ color:T.ink2 }}>3:54</strong>, the plan asked for 4:08,
              the race gave 4:18. That is 24s of proven capability left on the erg.
            </div>
          </Card>
          <Card pad={14}>
            <Tag tone="warn">RUNNING</Tag>
            <div className="num" style={{ fontSize:22, fontWeight:800, color:T.ink, marginTop:8 }}>
              {fmtMMSS(now.runTotal)}
              {now.field && <span style={{ fontSize:12, fontWeight:700, color:T.warn, marginLeft:7 }}>top {now.field.running.top}%</span>}
            </div>
            <div style={{ fontSize:11, color:T.ink3, marginTop:4, lineHeight:1.5 }}>
              {prev ? `${fmtMMSS(Math.abs(now.runTotal - prev.runTotal))} faster than Riga and ` : ""}
              {fmtMMSS(Math.abs(budget[0].delta))} under plan, with no fade — but still the weakest
              discipline against this field{now.field ? `, ${(now.field.running.top - now.field.stations.top).toFixed(1)} points behind the stations` : ""}.
              The next block's headline, and R1 is where it starts.
            </div>
          </Card>
          <Card pad={14}>
            <Tag tone="info">ROXZONE</Tag>
            <div className="num" style={{ fontSize:22, fontWeight:800, color:T.ink, marginTop:8 }}>
              {fmtMMSS(now.roxzone)}
              {now.field && <span style={{ fontSize:12, fontWeight:700, color:T.info, marginLeft:7 }}>top {now.field.roxzone.top}%</span>}
            </div>
            <div style={{ fontSize:11, color:T.ink3, marginTop:4, lineHeight:1.5 }}>
              The only bucket over budget and the only one slower than {prevRace.name.replace("HYROX ", "")}.
              Mid-table for this field, so the cheapest seconds on the board: the exits after row
              (0:40), farmers (0:46) and lunges (1:04) are worth ~50s of pure execution.
            </div>
          </Card>
        </div>
      </Sec>

      <Note tone="info" icon="📄">
        Splits, ranks and field positions are HYROX's own published figures — the race
        replay plus the app's Metrics tab. HYROX rounds every split independently, so
        running + stations + roxzone comes to {fmtAuto(now.runTotal + now.stationTotal + now.roxzone)}{" "}
        against a {fmtHMS(now.finish)} finish
        {now.roundingGap ? ` (${fmtDelta(now.roundingGap)} of rounding)` : ""}
        {prev && prev.roundingGap ? `; ${prevRace.name.replace("HYROX ", "")} overshoots by ${fmtMMSS(prev.roundingGap)} the same way` : ""}.
      </Note>
    </div>
  );
}

function RaceTargets({ ana }) {
  const days = Math.max(0, Math.ceil((new Date(RACE.dateISO) - new Date(TODAY)) / 86400000));
  const budgetTotal = RACE_BUDGET.reduce((s, b) => s + b.target, 0);
  const gainTotal = RACE_GAINS.reduce((s, g) => s + g.sec, 0);
  const maxGain = Math.max(...RACE_GAINS.map(g => g.sec));
  const blockPhase = TAPER_PLAN.find(b => b.start === RACE.blockStart) || TAPER_PLAN[0];
  const blockStart = new Date(blockPhase.start);
  const raceDay = new Date(RACE.dateISO);
  const progress = Math.min(100, Math.max(0, ((new Date(TODAY) - blockStart) / (raceDay - blockStart)) * 100));
  const { tsb } = ana;

  return (
    <div>
      {/* countdown hero */}
      <Card pad={0} lift={false} style={{ marginBottom:20, overflow:"hidden" }}>
        <div style={{ padding:"22px", background:`linear-gradient(135deg, ${T.accentBg}, transparent 60%)` }}>
          <div style={{ display:"flex", gap:22, alignItems:"center", flexWrap:"wrap" }}>
            <div>
              <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.18em", color:T.ink3 }}>{RACE.name} · {RACE.label}</div>
              <div className="num" style={{ display:"flex", alignItems:"baseline", gap:9, marginTop:4 }}>
                <span style={{ fontSize:54, fontWeight:800, color:T.ink, lineHeight:1, letterSpacing:"-0.04em" }}>{days}</span>
                <span style={{ fontSize:15, fontWeight:700, color:T.ink3 }}>{days === 1 ? "day" : "days"} out</span>
              </div>
            </div>
            <div style={{ marginLeft:"auto", textAlign:"right" }}>
              <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>TARGET</div>
              <div className="num" style={{ fontSize:36, fontWeight:800, color:T.accentIn, letterSpacing:"-0.03em" }}>{RACE.target}</div>
              <div className="num" style={{ fontSize:11, color:T.ink3 }}>Athens was {PREV_RACE.result}</div>
            </div>
          </div>
          <div style={{ marginTop:20 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:T.ink3, marginBottom:6 }}>
              <span>{blockPhase.theme} · block start</span>
              <span>{progress.toFixed(0)}% through the block</span>
              <span>Race day</span>
            </div>
            <Bar value={progress} tone="accent" height={8} />
          </div>
        </div>
      </Card>

      <div className="split-even">
        <Sec title="Race-day budget" sub={`Adds up to ${fmtHMS(budgetTotal)} — ${fmtMMSS(parseClock(RACE.target) - budgetTotal)} of headroom on ${RACE.target}`}>
          <Card pad={16}>
            {RACE_BUDGET.map((b, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:11, marginBottom:12 }}>
                <div style={{ minWidth:118 }}>
                  <div style={{ fontSize:12, fontWeight:700, color:T.ink }}>{b.part}</div>
                  <div style={{ fontSize:10, color:T.ink3 }}>{b.note}</div>
                </div>
                <Bar value={pct(b.target, budgetTotal)} tone={i === 0 ? "warn" : i === 1 ? "accent" : "info"} height={18} radius={6} />
                <div className="num" style={{ fontSize:13, fontWeight:800, color:T.ink, minWidth:52, textAlign:"right" }}>{fmtMMSS(b.target)}</div>
              </div>
            ))}
            <div style={{ display:"flex", justifyContent:"space-between", paddingTop:11, borderTop:`1px solid ${T.lineDim}` }}>
              <span style={{ fontSize:11.5, fontWeight:700, color:T.ink2 }}>Total</span>
              <span className="num" style={{ fontSize:13, fontWeight:800, color:T.accentIn }}>{fmtHMS(budgetTotal)}</span>
            </div>
          </Card>
        </Sec>

        <Sec title={`Where the ${fmtMMSS(gainTotal)} comes from`} sub={`identified gains vs ${PREV_RACE.name.replace("HYROX ", "")}`}>
          <Card pad={16}>
            {RACE_GAINS.map((g, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:11, marginBottom:10 }}>
                <div style={{ minWidth:78, fontSize:11.5, fontWeight:700, color:T.ink }}>{g.name}</div>
                <Bar value={(g.sec / maxGain) * 100} tone="ok" height={15} radius={5} />
                <div className="num" style={{ fontSize:11.5, fontWeight:800, color:T.ok, minWidth:44, textAlign:"right" }}>−{fmtMMSS(g.sec)}</div>
              </div>
            ))}
            <div style={{ marginTop:8, paddingTop:10, borderTop:`1px solid ${T.lineDim}` }}>
              {RACE_GAINS.slice(0, 4).map(g => (
                <div key={g.name} style={{ fontSize:10.5, color:T.ink3, marginBottom:4, lineHeight:1.5 }}>
                  <strong style={{ color:T.ink2 }}>{g.name}:</strong> {g.how}
                </div>
              ))}
            </div>
          </Card>
        </Sec>
      </div>

      <Sec title="Station targets" sub="Athens result → Copenhagen target">
        <div className="grid g4">
          {STATION_TARGETS.map((r, i) => (
            <Stat key={i} label={r.label} value={r.target} sub={`Athens ${r.prev}`} tone="accent" accentBar />
          ))}
        </div>
      </Sec>

      <Sec title="Race week">
        <div className="grid g2">
          <Card pad={14}>
            <Tag tone={tsb >= 10 ? "ok" : "warn"}>FORM TARGET</Tag>
            <div className="num" style={{ fontSize:22, fontWeight:800, color:T.ink, marginTop:8 }}>TSB +10 → +20</div>
            <div style={{ fontSize:11, color:T.ink3, marginTop:4 }}>by Mar 26 · currently {tsb >= 0 ? "+" : ""}{tsb.toFixed(0)}</div>
          </Card>
          <Card pad={14}>
            <Tag tone="accent">TAPER</Tag>
            <div className="num" style={{ fontSize:22, fontWeight:800, color:T.ink, marginTop:8 }}>Mar 22 · −40%</div>
            <div style={{ fontSize:11, color:T.ink3, marginTop:4 }}>cut volume, keep intensity touches</div>
          </Card>
          <Card pad={14}>
            <Tag tone="ok">NO HEAT BLOCK</Tag>
            <div className="num" style={{ fontSize:22, fontWeight:800, color:T.ink, marginTop:8 }}>Indoor · March</div>
            <div style={{ fontSize:11, color:T.ink3, marginTop:4 }}>Athens needed sauna; this load is simply freed</div>
          </Card>
          <Card pad={14}>
            <Tag tone="info">VENUE</Tag>
            <div style={{ fontSize:15, fontWeight:800, color:T.ink, marginTop:8 }}>{RACE.venue}</div>
            <div style={{ fontSize:11, color:T.ink3, marginTop:4 }}>walk the roxzone route on Mar 26</div>
          </Card>
        </div>
      </Sec>
    </div>
  );
}

/* ── Which Garmin lap backs each official split ───────────────────────────
   Official results carry times and ranks but never heart rate, so HR is
   borrowed from the watch. That is only sound when the laps actually line up.
   `official.lapAlign` says how much to trust them:
     absent  → the watch was lapped at every station, match by name then order
     false   → nothing lines up, borrow nothing
     object  → explicit { runs:[lapI|null], stations:[lapI|null] } for a race
               where presses were merged, missed, or the trace is unreliable;
               a null (or a missing array) means that split gets no HR.
   ───────────────────────────────────────────────────────────────────────── */
function lapHrResolver(s) {
  const align = (s.official || {}).lapAlign;
  const laps = s.laps || [];
  const byIndex = {};
  laps.forEach(l => { byIndex[l.i] = l; });
  const runLaps = laps.filter(l => l.role === "run");
  const stationLaps = laps.filter(l => l.role === "station");

  const explicit = (arr, i) => {
    const li = arr ? arr[i] : null;
    return li == null ? null : (byIndex[li] || null);
  };
  const hr = l => (l ? { avgHr:l.avgHr ?? null, maxHr:l.maxHr ?? null } : { avgHr:null, maxHr:null });

  if (align === false) return { run:() => hr(null), station:() => hr(null), anyHr:false };
  if (align && typeof align === "object") return {
    run:    i => hr(explicit(align.runs, i)),
    station:i => hr(explicit(align.stations, i)),
    anyHr:  !!(align.runs || align.stations),
  };
  return {
    run:    i => hr(runLaps[i]),
    station:(i, name) => {
      if (name && s.stationNames) {
        const hit = stationLaps.find(l => s.stationNames[l.i] === name);
        if (hit) return hr(hit);
      }
      return hr(stationLaps[i]);
    },
    anyHr: true,
  };
}

/* ── one Hyrox session, in detail ────────────────────────────────────────── */
function SessionDetail({ s }) {
  const allLaps = s.laps || [];
  const runLaps = allLaps.filter(l => l.role === "run");
  const stationLaps = allLaps.filter(l => l.role === "station");
  const warmupLaps = allLaps.filter(l => l.role === "warmup" || l.role === "cooldown");
  const stationDisplay = (lap, idx) => (s.stationNames && s.stationNames[lap.i]) || `Station ${idx + 1}`;

  // Official results (when uploaded) are the source of truth for times and
  // ranks; heart rate is borrowed from the watch, but only from laps that
  // genuinely back the split — see lapHrResolver.
  const official = s.official || null;
  const hasOfficial = !!official;
  const lapHr = lapHrResolver(s);

  const runs = hasOfficial && official.runs
    ? official.runs.map((r, i) => ({ i:i+1, t:r.time, rank:r.rank ?? null, ...lapHr.run(i) }))
    : runLaps.map((l, i) => ({ i:i+1, t:l.t, rank:null, avgHr:l.avgHr ?? null, maxHr:l.maxHr ?? null }));

  const stations = hasOfficial && official.stations
    ? official.stations.map((st, i) => ({ i:i+1, name:st.name, t:st.time, rank:st.rank ?? null,
        avgHr:lapHr.station(i, st.name).avgHr, named:true }))
    : stationLaps.map((l, i) => ({ i:i+1, name:stationDisplay(l, i), t:l.t, rank:null, avgHr:l.avgHr ?? null,
        dist:l.dist, named: !!(s.stationNames && s.stationNames[l.i]) }));

  const runTimes = runs.map(r => r.t), statTimes = stations.map(x => x.t);
  const totalRun = runTimes.reduce((a, b) => a + b, 0);
  const totalStat = statTimes.reduce((a, b) => a + b, 0);
  const avgRun = runTimes.length ? totalRun / runTimes.length : 0;
  const fastRun = runTimes.length ? Math.min(...runTimes) : 0;
  const slowRun = runTimes.length ? Math.max(...runTimes) : 0;
  const maxStat = statTimes.length ? Math.max(...statTimes) : 1;
  const displayTotal = hasOfficial && official.finishTime ? official.finishTime : s.totalTime;
  const hrTone = hr => !hr ? "mute" : hr > 167 ? "bad" : hr > 146 ? "warn" : "ok";

  return (
    <div>
      <div style={{ display:"flex", alignItems:"baseline", gap:10, flexWrap:"wrap", marginBottom:14 }}>
        <h3 style={{ margin:0, fontSize:17, fontWeight:800, color:T.ink, letterSpacing:"-0.01em" }}>{s.name}</h3>
        <span className="num" style={{ fontSize:11.5, color:T.ink3 }}>{s.date}</span>
        {hasOfficial && <Tag tone="ok">🏁 OFFICIAL RESULTS</Tag>}
        {s.type && <Tag tone="accent">{s.type}</Tag>}
      </div>

      {hasOfficial && (official.overallRank != null || official.agRank != null) && (
        <Card pad={14} lift={false} style={{ marginBottom:16, display:"flex", gap:22, flexWrap:"wrap", alignItems:"baseline" }}>
          {official.overallRank != null && (
            <div>
              <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>OVERALL</div>
              <div className="num" style={{ fontSize:22, fontWeight:800, color:T.ink, marginTop:2 }}>#{official.overallRank}</div>
            </div>
          )}
          {official.agRank != null && (
            <div>
              <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>
                AGE GROUP{official.ageGroup ? ` ${official.ageGroup}` : ""}
              </div>
              <div className="num" style={{ fontSize:22, fontWeight:800, color:T.accentIn, marginTop:2 }}>#{official.agRank}</div>
            </div>
          )}
          <div style={{ marginLeft:"auto", textAlign:"right", fontSize:10.5, color:T.ink3, lineHeight:1.6 }}>
            {official.venue && <div>{official.venue}</div>}
            {official.division && <div>{official.division}{official.bib ? ` · bib ${official.bib}` : ""}</div>}
          </div>
        </Card>
      )}

      <div className="grid g3" style={{ marginBottom:16 }}>
        <Stat label="Total time" value={fmtHMS(displayTotal)} sub={hasOfficial ? "official finish" : "session total"} tone="ink" accentBar />
        <Stat label={`Running ×${runs.length}`} value={fmtMMSS(totalRun)} sub={avgRun ? `avg ${fmtMMSS(avgRun)}` : "—"} tone="warn" accentBar />
        <Stat label={`Stations ×${stations.length}`} value={fmtMMSS(totalStat)} sub={`${pct(totalStat, displayTotal).toFixed(0)}% of session`} tone="accent" accentBar />
        <Stat label="Avg HR" value={s.avgHR ? `${s.avgHR}` : "—"} unit="bpm"
          sub={(() => {
            const wider = hasOfficial && official.recordedTime && official.recordedTime !== official.finishTime;
            const tail = wider ? "whole recording, incl. past the line" : hasOfficial ? "across the race" : "whole session";
            return s.maxHR ? `max ${s.maxHR} · ${tail}` : tail;
          })()}
          tone={hrTone(s.avgHR)} accentBar />
        <Stat label="Run range" value={runs.length ? `${fmtMMSS(fastRun)}–${fmtMMSS(slowRun)}` : "—"} sub="fastest → slowest" tone="info" accentBar />
        {runs.length > 1 && <Stat label="Run spread" value={`+${fmtMMSS(slowRun - fastRun)}`} sub="slowest − fastest split" tone={slowRun - fastRun > 25 ? "warn" : "ok"} accentBar />}
      </div>

      {s.estimateMin && (
        <Card pad={18} lift={false} style={{ marginBottom:16, background:`linear-gradient(135deg, ${T.accentBg}, transparent 65%)`,
          display:"flex", justifyContent:"space-between", alignItems:"center", gap:14, flexWrap:"wrap" }}>
          <div>
            <div style={{ fontSize:9.5, fontWeight:800, letterSpacing:"0.14em", color:T.ink3 }}>PROJECTED FINISH</div>
            <div className="num" style={{ fontSize:34, fontWeight:800, color:T.accentIn, letterSpacing:"-0.03em", marginTop:2 }}>~{s.estimateMin} min</div>
          </div>
          <div style={{ textAlign:"right", fontSize:11, color:T.ink3 }}>
            <div>extrapolated from this session</div>
            <div style={{ marginTop:3 }}>target {RACE.target} in {RACE.label}</div>
          </div>
        </Card>
      )}

      <div className="split-even">
        {runs.length > 0 && (
          <Sec title={`Run splits · ${runs.length} laps${hasOfficial ? " · official" : ""}`}>
            <Card pad={16}>
              {runs.map((run, i) => {
                const isF = run.t === fastRun, isS = run.t === slowRun && fastRun !== slowRun;
                const tone = isF ? "ok" : isS ? "bad" : "warn";
                return (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:9, marginBottom:6 }}>
                    <div className="num" style={{ fontSize:10, color:T.ink3, minWidth:24, textAlign:"right" }}>R{i+1}</div>
                    <Bar value={(run.t / (slowRun || 1)) * 86 + 14} tone={tone} height={18} radius={5} />
                    <div className="num" style={{ fontSize:12, fontWeight:800, color:TONE[tone], minWidth:44, textAlign:"right" }}>{fmtMMSS(run.t)}</div>
                    {run.avgHr && (
                      <div className="num" style={{ fontSize:10, color:TONE[hrTone(run.avgHr)], minWidth:46, textAlign:"right" }}>
                        ♥{run.avgHr}{run.maxHr ? <span style={{ color:T.ink3 }}>/{run.maxHr}</span> : null}
                      </div>
                    )}
                    {run.rank != null && <div className="num" style={{ fontSize:9.5, color:T.ink3, minWidth:34, textAlign:"right" }}>#{run.rank}</div>}
                  </div>
                );
              })}
              <div className="num" style={{ display:"flex", gap:16, flexWrap:"wrap", marginTop:11, paddingTop:10,
                borderTop:`1px solid ${T.lineDim}`, fontSize:10.5, color:T.ink3 }}>
                {avgRun > 0 && <span>avg <strong style={{ color:T.ink }}>{fmtMMSS(avgRun)}</strong></span>}
                {fastRun !== slowRun && <span>drift <strong style={{ color:T.warn }}>+{fmtMMSS(slowRun - fastRun)}</strong></span>}
                <span>total <strong style={{ color:T.ink }}>{fmtMMSS(totalRun)}</strong></span>
              </div>
            </Card>
          </Sec>
        )}

        {stations.length > 0 && (
          <Sec title={`Station breakdown${hasOfficial ? " · official" : ""}`}>
            <Card pad={16}>
              {stations.map((st, i) => (
                <div key={i} style={{ marginBottom:11 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:8, marginBottom:4 }}>
                    <span style={{ fontSize:11.5, fontWeight:600, color: st.named ? T.ink : T.ink3, fontStyle: st.named ? "normal" : "italic" }}>{st.name}</span>
                    <span className="num" style={{ fontSize:12.5, fontWeight:800, color:T.accentIn }}>{fmtMMSS(st.t)}</span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                    <Bar value={(st.t / maxStat) * 88 + 12} tone="accent" height={13} radius={5} />
                    <div className="num" style={{ fontSize:9.5, color:T.ink3, minWidth:72, textAlign:"right" }}>
                      {st.avgHr ? `♥${st.avgHr}` : ""}
                      {st.rank != null ? `${st.avgHr ? " · " : ""}#${st.rank}` : (st.dist ? ` · ${st.dist}m` : "")}
                    </div>
                  </div>
                </div>
              ))}
              {hasOfficial && official.roxzone && (
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:10, paddingTop:10, borderTop:`1px solid ${T.lineDim}` }}>
                  <span style={{ fontSize:11, color:T.ink2 }}>Roxzone (transitions)</span>
                  <span className="num" style={{ fontSize:12, fontWeight:800, color:T.info }}>
                    {fmtMMSS(official.roxzone.time)}{official.roxzone.rank != null ? ` · #${official.roxzone.rank}` : ""}
                  </span>
                </div>
              )}
              {!hasOfficial && !s.stationNames && (
                <Note tone="warn" icon="💡">Add <code>stationNames</code> to this entry in HYROX_DATA to unlock per-station trends.</Note>
              )}
            </Card>
          </Sec>
        )}
      </div>

      {hasOfficial && official.recordedTime && official.recordedTime !== official.finishTime ? (
        <Note tone="mute" icon="⌚">
          The watch recorded {fmtHMS(official.recordedTime)} against an official {fmtHMS(official.finishTime)} —
          it was not stopped on the line. Times and splits above are the official ones;
          the recording is used only for heart rate, and only on the laps that line up with a split.
        </Note>
      ) : warmupLaps.length > 0 ? (
        <div className="num" style={{ fontSize:10, color:T.ink3, textAlign:"center", marginBottom:16 }}>
          Ignoring {warmupLaps.length} warm-up/cool-down lap{warmupLaps.length > 1 ? "s" : ""} ({warmupLaps.map(l => fmtMMSS(l.t)).join(", ")}) — outside the timed session.
        </div>
      ) : null}

      {s.description && (
        <Sec title="Garmin description">
          <Card pad={16}><div style={{ fontSize:12.5, color:T.ink2, whiteSpace:"pre-wrap", lineHeight:1.6 }}>{s.description}</div></Card>
        </Sec>
      )}

      {s.photos && s.photos.length > 0 && (
        <Sec title={`Photos · ${s.photos.length}`}>
          <div className="scroll-x" style={{ display:"flex", gap:10, paddingBottom:6 }}>
            {s.photos.map((url, i) => (
              <a key={i} href={url} target="_blank" rel="noopener noreferrer" style={{ flexShrink:0 }}>
                <img src={url} alt={`session photo ${i+1}`} style={{ height:150, borderRadius:11, border:`1px solid ${T.line}`, display:"block" }} />
              </a>
            ))}
          </div>
        </Sec>
      )}

      <SessionNotes s={s} />
    </div>
  );
}

function SessionNotes({ s }) {
  const key = `hyrox-notes-${s.id}`;
  const [text, setText] = useState(() => {
    if (typeof window === "undefined") return s.notes || "";
    try { return window.localStorage.getItem(key) || s.notes || ""; } catch { return s.notes || ""; }
  });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try { window.localStorage.setItem(key, text); } catch { /* private mode — notes stay in-session */ }
  }, [text, key]);

  return (
    <Sec title="Session notes" right={
      <button className="tap" onClick={() => setOpen(o => !o)} style={{ fontSize:11, fontWeight:700, color:T.accentIn, cursor:"pointer" }}>
        {open ? "Hide" : text ? "Edit" : "Add notes"}
      </button>
    }>
      {!open && text && (
        <Card pad={16}><div style={{ fontSize:12.5, color:T.ink2, whiteSpace:"pre-wrap", lineHeight:1.6 }}>{text}</div></Card>
      )}
      {!open && !text && <Card pad={16}><Empty>No notes for this session yet.</Empty></Card>}
      {open && (
        <Card pad={16}>
          <textarea value={text} onChange={e => setText(e.target.value)}
            placeholder="Prescribed workout, conditions, how it felt…"
            style={{ width:"100%", minHeight:170, padding:"11px 13px", background:T.bg, color:T.ink,
              border:`1px solid ${T.line}`, borderRadius:10, fontSize:13, lineHeight:1.6, resize:"vertical", outline:"none" }} />
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:10, marginTop:10, flexWrap:"wrap" }}>
            <span style={{ fontSize:10, color:T.ink3 }}>Saved in this browser only · {text.length} chars</span>
            <Chip tone="accent" active onClick={() => { try { navigator.clipboard.writeText(text); } catch {} }}>📋 Copy</Chip>
          </div>
        </Card>
      )}
    </Sec>
  );
}

/* ── cross-session trends ────────────────────────────────────────────────── */
function HyroxTrends({ sessions, ana }) {
  // Same lap-alignment rule as SessionDetail, via the shared resolver.
  const sessRuns = (sess) => {
    const lapHr = lapHrResolver(sess);
    if (sess.official && sess.official.runs)
      return sess.official.runs.map((r, i) => ({ t:r.time, avgHr:lapHr.run(i).avgHr }));
    return (sess.laps || []).filter(l => l.role === "run").map(l => ({ t:l.t, avgHr:l.avgHr || null }));
  };
  const sessStations = (sess) => {
    const lapHr = lapHrResolver(sess);
    if (sess.official && sess.official.stations)
      return sess.official.stations.map((st, i) => ({ name:st.name, t:st.time, hr:lapHr.station(i, st.name).avgHr }));
    return (sess.laps || []).filter(l => l.role === "station")
      .map(l => ({ name: sess.stationNames && sess.stationNames[l.i], t:l.t, hr:l.avgHr || null }));
  };
  const sessTotal = (sess) => (sess.official && sess.official.finishTime) ? sess.official.finishTime : sess.totalTime;

  const tot = sessions.map(s => ({
    date:s.date, id:s.id, totalTime:sessTotal(s),
    runTime:sessRuns(s).reduce((a, b) => a + b.t, 0),
    stationTime:sessStations(s).reduce((a, b) => a + b.t, 0),
  }));
  const byStation = {};
  sessions.forEach(s => sessStations(s).forEach(st => {
    if (!st.name) return;
    (byStation[st.name] = byStation[st.name] || []).push({ date:s.date, time:st.t, hr:st.hr });
  }));
  const runIdx = {};
  sessions.forEach(s => sessRuns(s).forEach((r, i) => {
    (runIdx[`R${i+1}`] = runIdx[`R${i+1}`] || []).push({ date:s.date, time:r.t });
  }));
  const stationNames = Object.keys(byStation);
  const sims = ana.hyroxSims;

  return (
    <div>
      <Sec title="Total time across sessions">
        <Card pad={16}>
          {tot.length >= 2
            ? <Sparkline data={tot.map(t => [t.date, t.totalTime])} color={T.accent} height={110} fmt={v => fmtHMS(v)} />
            : <Empty>Need at least 2 sessions to draw a trend ({tot.length} so far).</Empty>}
          <div className="grid g3" style={{ marginTop:14 }}>
            {tot.map(t => (
              <Card key={t.id} pad={12}>
                <div className="num" style={{ fontSize:10, color:T.ink3 }}>{t.date}</div>
                <div className="num" style={{ fontSize:17, fontWeight:800, color:T.ink, marginTop:3 }}>{fmtHMS(t.totalTime)}</div>
                <div className="num" style={{ fontSize:10, color:T.ink3, marginTop:3 }}>run {fmtMMSS(t.runTime)} · stn {fmtMMSS(t.stationTime)}</div>
              </Card>
            ))}
          </div>
        </Card>
      </Sec>

      <Sec title="Station times" sub="Same station, session over session">
        {stationNames.length === 0
          ? <Card><Empty>No stations named across sessions yet — add <code>stationNames</code> in HYROX_DATA to unlock this.</Empty></Card>
          : <div className="grid g2">
              {stationNames.map(name => {
                const series = byStation[name];
                const times = series.map(x => x.time);
                const best = Math.min(...times), worst = Math.max(...times);
                const delta = series[series.length-1].time - series[0].time;
                const tone = series.length < 2 ? "mute" : delta < -5 ? "ok" : delta > 5 ? "bad" : "mute";
                const trend = series.length < 2 ? "single session" : delta < -5 ? `↓ ${fmtMMSS(Math.abs(delta))} faster` : delta > 5 ? `↑ ${fmtMMSS(delta)} slower` : "≈ holding";
                return (
                  <Card key={name} pad={14}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:8, marginBottom:10 }}>
                      <span style={{ fontSize:12.5, fontWeight:700, color:T.ink }}>{name}</span>
                      <span style={{ fontSize:11, fontWeight:700, color:TONE[tone] }}>{trend}</span>
                    </div>
                    <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:74 }}>
                      {series.map((p, i) => {
                        const h = ((p.time - best) / (worst - best || 1)) * 62 + 16;
                        const isLast = i === series.length - 1;
                        return (
                          <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"flex-end", height:"100%" }}>
                            <div className="num" style={{ fontSize:10, fontWeight:700, color: isLast ? T.accentIn : T.ink3 }}>{fmtMMSS(p.time)}</div>
                            <div style={{ width:"100%", height:h, background: isLast ? T.accent : "#4c3a86", borderRadius:"4px 4px 0 0", marginTop:4 }} />
                            <div className="num" style={{ fontSize:9, color:T.ink3, marginTop:4 }}>{fmtISO(p.date)}</div>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                );
              })}
            </div>}
      </Sec>

      <Sec title="Run times by position" sub="Does the drift show up in the same lap every time?">
        <Card pad={16}>
          {Object.entries(runIdx).filter(([, arr]) => arr.length >= 2).length === 0
            ? <Empty>Need ≥2 sessions with run laps.</Empty>
            : Object.entries(runIdx).filter(([, arr]) => arr.length >= 2).map(([k, series]) => {
                const delta = series[series.length-1].time - series[0].time;
                const tone = delta < -3 ? "ok" : delta > 3 ? "bad" : "mute";
                return (
                  <div key={k} style={{ display:"flex", alignItems:"center", gap:11, padding:"8px 0",
                    borderBottom:`1px solid ${T.lineDim}` }}>
                    <div style={{ fontSize:11.5, fontWeight:800, color:T.run, minWidth:30 }}>{k}</div>
                    <div className="num" style={{ flex:1, display:"flex", gap:6 }}>
                      {series.map((p, i) => (
                        <span key={i} style={{ flex:1, fontSize:10.5, textAlign:"center",
                          color: i === series.length-1 ? T.ink : T.ink3, fontWeight: i === series.length-1 ? 700 : 400 }}>
                          {fmtMMSS(p.time)}
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize:10.5, fontWeight:700, color:TONE[tone], minWidth:64, textAlign:"right" }}>
                      {delta < -3 ? "↓ faster" : delta > 3 ? "↑ slower" : "≈ same"}
                    </div>
                  </div>
                );
              })}
        </Card>
      </Sec>

      {sims.length > 0 && (
        <Sec title="Simulation log" sub="Hyrox sims and races, oldest first">
          <Card pad={16}>
            {sims.map((a, i) => (
              <div key={i} style={{ padding:"11px 0", borderBottom: i < sims.length-1 ? `1px solid ${T.lineDim}` : "none" }}>
                <div style={{ display:"flex", justifyContent:"space-between", gap:8, alignItems:"baseline" }}>
                  <span style={{ fontSize:12.5, fontWeight:700, color:T.accentIn }}>🦘 {a.Title}</span>
                  <span className="num" style={{ fontSize:10, color:T.ink3 }}>{a._date}</span>
                </div>
                <div className="num" style={{ display:"flex", gap:13, flexWrap:"wrap", fontSize:10.5, color:T.ink3, marginTop:5 }}>
                  <span title={officialDur(a) ? `official finish · watch recorded ${fmtDur(a._dur)}` : undefined}>
                    {fmtDur(shownDur(a))}{officialDur(a) ? " 🏁" : ""}
                  </span>
                  <span>♥ {a._avgHR}</span>
                  {a._dist > 0 && <span>{a._dist.toFixed(1)} km</span>}
                  {parseNum(a["Avg Ground Contact Time"]) && <span>GCT {Math.round(parseNum(a["Avg Ground Contact Time"]))}ms</span>}
                  <span style={{ color: a._trimp > 80 ? T.bad : T.accentIn, fontWeight:700 }}>TRIMP {a._trimp.toFixed(0)}</span>
                </div>
              </div>
            ))}
            {sims.length > 1 && (() => {
              const d = sims[sims.length-1]._avgHR - sims[0]._avgHR;
              return <Note tone={d < 0 ? "ok" : "warn"}>
                {d < 0
                  ? `Average HR down ${Math.abs(d)} bpm across ${sims.length} sims — aerobic efficiency improving.`
                  : `Average HR up ${d} bpm across ${sims.length} sims — either accumulated fatigue or genuinely harder efforts.`}
              </Note>;
            })()}
          </Card>
        </Sec>
      )}
    </div>
  );
}

function RaceView({ ana }) {
  const sessions = Object.entries(HYROX_DATA).map(([id, s]) => ({ id, ...s })).sort((a, b) => a.date.localeCompare(b.date));
  const [tab, setTab] = useState("targets");
  const [sel, setSel] = useState(Math.max(0, sessions.length - 1));

  return (
    <div className="fade">
      <SubNav items={[["targets","TARGETS"],["athens","ATHENS 🏁"],["sessions","SESSIONS"],["trends","TRENDS"]]} value={tab} onChange={setTab} />
      {tab === "targets" && (RACE.result && TODAY >= RACE.dateISO
        ? <RaceResult ana={ana} race={RACE} prev={PREV_RACE} budget={RACE_BUDGET} gains={RACE_GAINS} />
        : <RaceTargets ana={ana} />)}
      {tab === "athens" && <RaceResult ana={ana} race={ATHENS} prev={RIGA} budget={ATHENS_BUDGET} gains={ATHENS_GAINS} />}
      {tab === "sessions" && (sessions.length === 0
        ? <Card><Empty>No Hyrox sessions yet. They appear automatically when an activity is named with “hyrox” or “race simulation”.</Empty></Card>
        : <>
            {sessions.length > 1 && (
              <div className="scroll-x no-bar" style={{ display:"flex", gap:7, marginBottom:18 }}>
                {sessions.map((s, i) => (
                  <Chip key={s.id} active={sel === i} onClick={() => setSel(i)}>
                    {fmtISO(s.date)}{s.official ? " 🏁" : ""}
                  </Chip>
                ))}
              </div>
            )}
            <SessionDetail s={sessions[sel]} />
          </>)}
      {tab === "trends" && (sessions.length === 0
        ? <Card><Empty>No Hyrox sessions to compare yet.</Empty></Card>
        : <HyroxTrends sessions={sessions} ana={ana} />)}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHELL — header, sync state, auth controls, navigation
   ═══════════════════════════════════════════════════════════════════════════ */
const WORKER = "https://auth.simas.fit";

// Sync freshness. LAST_RUN = update.py attempted a sync (any outcome).
// LAST_DATA = fresh Garmin data actually landed. The gap between them is what
// tells you whether the scheduler or the tokens are the thing that broke.
function syncState() {
  const now = new Date();
  const lastRun = new Date(LAST_RUN), lastData = new Date(LAST_DATA);
  const clock = d => d.toLocaleTimeString(undefined, { hour:"2-digit", minute:"2-digit" });
  const day = d => {
    const t = new Date(); t.setHours(0,0,0,0);
    const y = new Date(t); y.setDate(y.getDate() - 1);
    const dd = new Date(d); dd.setHours(0,0,0,0);
    if (dd.getTime() === t.getTime()) return "today";
    if (dd.getTime() === y.getTime()) return "yesterday";
    return d.toLocaleDateString(undefined, { weekday:"short", month:"short", day:"numeric" });
  };
  const ago = d => {
    const m = Math.floor((now - d) / 60000);
    if (m < 1) return "just now";
    if (m < 60) return `${m} min ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ${m % 60}m ago`;
    return `${Math.floor(h / 24)}d ago`;
  };
  const runMin = (now - lastRun) / 60000, dataMin = (now - lastData) / 60000;
  if (dataMin > 28 * 60) return { tone:"bad", short:"tokens expired",
    msg:`Last data ${day(lastData)} ${clock(lastData)} (${ago(lastData)}) — OAuth1 likely expired, tap Renew.` };
  if (runMin > 90) return { tone:"warn", short:"scheduler stuck",
    msg:`Last run ${clock(lastRun)} (${ago(lastRun)}) — the hourly cron may have stopped, tap Refresh.` };
  // MyFitnessPal only counts once it has been connected (LAST_MFP non-empty),
  // and ranks below Garmin: a dead nutrition feed is worth a word, not a red dot.
  if (LAST_MFP && (now - new Date(LAST_MFP)) / 60000 > 28 * 60) {
    const lastMfp = new Date(LAST_MFP);
    return { tone:"warn", short:"MFP disconnected",
      msg:`MyFitnessPal last synced ${day(lastMfp)} (${ago(lastMfp)}) — the session cookie has likely expired, reconnect below.` };
  }
  return { tone:"ok", short:`synced ${ago(lastRun)}`, msg:`Synced ${clock(lastRun)} · data through ${day(lastData)}.` };
}

function AuthControls() {
  const [refresh, setRefresh] = useState({ state:"idle", msg:"" });
  const [renew, setRenew] = useState({ state:"idle", msg:"", session:null });
  const [code, setCode] = useState("");

  async function doRefresh() {
    setRefresh({ state:"busy", msg:"" });
    try {
      const res = await fetch(`${WORKER}/refresh`, {
        method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ mode:"activities" }),
      });
      const data = await res.json();
      if (data.status === "triggered") {
        setRefresh({ state:"ok", msg:"sync running" });
        setTimeout(() => setRefresh({ state:"idle", msg:"" }), 8000);
      } else setRefresh({ state:"err", msg:data.error || "failed" });
    } catch (e) { setRefresh({ state:"err", msg:e.message }); }
  }

  async function startRenew() {
    setRenew({ state:"busy", msg:"", session:null });
    try {
      const res = await fetch(`${WORKER}/auth/start`, { method:"POST" });
      const data = await res.json();
      if (data.status === "mfa_required") setRenew({ state:"mfa", msg:"code sent to your email", session:data.session });
      else if (data.error) setRenew({ state:"err", msg:data.error, session:null });
      else { setRenew({ state:"ok", msg:"credentials renewed" }); }
    } catch { setRenew({ state:"err", msg:"worker unreachable", session:null }); }
  }

  async function verify() {
    if (!code.trim()) return;
    setRenew(r => ({ ...r, state:"verifying" }));
    try {
      const res = await fetch(`${WORKER}/auth/verify`, {
        method:"POST", headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ code:code.trim(), session:renew.session }),
      });
      const data = await res.json();
      if (data.status === "success") { setRenew({ state:"ok", msg:"renewed — sync running", session:null }); setCode(""); }
      else setRenew(r => ({ ...r, state:"mfa", msg:data.error || "wrong code" }));
    } catch { setRenew(r => ({ ...r, state:"mfa", msg:"verify failed" })); }
  }

  const btn = (bg, border, color) => ({
    padding:"8px 13px", borderRadius:9, fontSize:11, fontWeight:700, cursor:"pointer",
    background:bg, border:`1px solid ${border}`, color, whiteSpace:"nowrap", transition:"all .16s ease",
  });

  return (
    <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
      {renew.state === "mfa" || renew.state === "verifying" ? (
        <div style={{ display:"flex", gap:7, alignItems:"center", flexWrap:"wrap" }}>
          <span style={{ fontSize:10.5, color:T.ink3 }}>Code from email:</span>
          <input value={code} onChange={e => setCode(e.target.value)} autoFocus inputMode="numeric" maxLength={8}
            placeholder="123456" onKeyDown={e => { if (e.key === "Enter") verify(); }}
            className="num"
            style={{ width:92, padding:"7px 10px", borderRadius:8, border:`1px solid ${T.accent}`, background:T.bg,
              color:T.ink, fontSize:14, fontWeight:700, letterSpacing:"0.16em", textAlign:"center", outline:"none" }} />
          <button className="tap" onClick={verify} disabled={renew.state === "verifying"} style={btn(T.accent, T.accent, "#fff")}>
            {renew.state === "verifying" ? "Verifying…" : "Submit"}
          </button>
          <button className="tap" onClick={() => { setRenew({ state:"idle", msg:"", session:null }); setCode(""); }}
            style={btn("transparent", T.line, T.ink3)}>Cancel</button>
          {renew.msg && <span style={{ fontSize:10.5, color: renew.msg.includes("sent") ? T.ink3 : T.bad }}>{renew.msg}</span>}
        </div>
      ) : (
        <>
          <button className="tap" onClick={doRefresh} disabled={refresh.state === "busy"}
            style={btn(refresh.state === "err" ? T.badBg : T.accent, refresh.state === "err" ? T.bad : T.accent,
                       refresh.state === "err" ? T.bad : "#fff")}>
            {refresh.state === "busy" ? "Refreshing…" : refresh.state === "ok" ? "✓ Running…" : refresh.state === "err" ? `✗ ${refresh.msg}` : "⟳ Refresh"}
          </button>
          <button className="tap" onClick={startRenew} disabled={renew.state === "busy"}
            style={btn("transparent", renew.state === "err" ? T.bad : T.line, renew.state === "err" ? T.bad : T.ink2)}>
            {renew.state === "busy" ? "Connecting…" : renew.state === "ok" ? "✓ Renewed" : renew.state === "err" ? `✗ ${renew.msg}` : "🔑 Renew"}
          </button>
        </>
      )}
    </div>
  );
}

// MyFitnessPal has no open API, so the credential is the website's own session
// cookie. It is pasted here once and sent to the Worker, which keeps it in KV
// and replays it hourly — that replay is what keeps it from expiring. The
// cookie is never stored in this page or the repo.
function MfpConnect() {
  const [open, setOpen] = useState(false);
  const [cookie, setCookie] = useState("");
  const [st, setSt] = useState({ state:"idle", msg:"" });

  async function connect() {
    if (!cookie.trim()) return;
    setSt({ state:"busy", msg:"" });
    try {
      const res = await fetch(`${WORKER}/mfp/connect`, {
        method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ cookie:cookie.trim() }),
      });
      const data = await res.json();
      if (data.status === "success") { setSt({ state:"ok", msg:data.message || "connected — sync running" }); setCookie(""); setOpen(false); }
      else setSt({ state:"err", msg:data.error || "failed" });
    } catch { setSt({ state:"err", msg:"worker unreachable" }); }
  }

  const since = LAST_MFP ? LAST_MFP.replace("T", " ").replace("Z", " UTC") : null;
  return (
    <div style={{ marginTop:12, paddingTop:11, borderTop:`1px solid ${T.lineDim}` }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
        <span style={{ fontSize:12, color:T.ink2, flex:"1 1 200px" }}>
          🍎 <strong>MyFitnessPal</strong>{" "}
          <span className="num" style={{ fontSize:10.5, color:T.ink3 }}>{since ? `last fetched ${since}` : "not connected"}</span>
        </span>
        <button className="tap" onClick={() => setOpen(o => !o)} style={{
          padding:"8px 13px", borderRadius:9, fontSize:11, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap",
          background:"transparent", border:`1px solid ${st.state === "err" ? T.bad : T.line}`, color: st.state === "err" ? T.bad : T.ink2 }}>
          {st.state === "ok" ? "✓ Connected" : since ? "Reconnect" : "Connect"}
        </button>
      </div>
      {open && (
        <div style={{ marginTop:10 }}>
          <div style={{ fontSize:10.5, color:T.ink3, lineHeight:1.6, marginBottom:7 }}>
            On a computer, log in at myfitnesspal.com → open DevTools → <strong style={{ color:T.ink2 }}>Network</strong> →
            reload → click any request to www.myfitnesspal.com → copy the whole <strong style={{ color:T.ink2 }}>Cookie</strong> request
            header and paste it here. Don't log out of that browser afterwards — logging out ends the session.
          </div>
          <textarea value={cookie} onChange={e => setCookie(e.target.value)} rows={3} placeholder="__Secure-next-auth.session-token=…; …"
            spellCheck={false} autoComplete="off"
            style={{ width:"100%", boxSizing:"border-box", padding:"8px 10px", borderRadius:8, border:`1px solid ${T.line}`,
              background:T.bg, color:T.ink, fontSize:11, fontFamily:"ui-monospace, monospace", resize:"vertical", outline:"none" }} />
          <div style={{ display:"flex", gap:8, alignItems:"center", marginTop:7, flexWrap:"wrap" }}>
            <button className="tap" onClick={connect} disabled={st.state === "busy"} style={{
              padding:"8px 13px", borderRadius:9, fontSize:11, fontWeight:700, cursor:"pointer",
              background:T.accent, border:`1px solid ${T.accent}`, color:"#fff" }}>
              {st.state === "busy" ? "Checking…" : "Save"}
            </button>
            {st.msg && <span style={{ fontSize:10.5, color: st.state === "err" ? T.bad : T.ok }}>{st.msg}</span>}
          </div>
        </div>
      )}
      {!open && st.state === "err" && <div style={{ fontSize:10.5, color:T.bad, marginTop:6 }}>{st.msg}</div>}
    </div>
  );
}

// Sync status and the credential controls. These are read once in a while and
// tapped rarely, so they sit at the foot of Today rather than occupying the
// top of every screen. The header keeps only a status dot, which turns amber
// or red — with a word saying which — when something actually needs attention.
function SyncPanel() {
  const sync = syncState();
  return (
    <Sec title="Sync" sub="Garmin data updates hourly on its own">
      <Card pad={16}>
        <div style={{ display:"flex", gap:14, alignItems:"flex-start", flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 240px", minWidth:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span className={sync.tone === "ok" ? "live" : ""} style={{ width:7, height:7, borderRadius:"50%",
                background:TONE[sync.tone], flexShrink:0 }} />
              <span style={{ fontSize:12.5, color: sync.tone === "ok" ? T.ink2 : TONE[sync.tone],
                fontWeight: sync.tone === "ok" ? 400 : 700, lineHeight:1.5 }}>{sync.msg}</span>
            </div>
            <div className="num" style={{ fontSize:10.5, color:T.ink3, marginTop:7 }}>
              Last run {LAST_RUN.replace("T", " ").replace("Z", " UTC")}
            </div>
          </div>
          <AuthControls />
        </div>
        <div style={{ fontSize:10.5, color:T.ink3, marginTop:12, paddingTop:11,
          borderTop:`1px solid ${T.lineDim}`, lineHeight:1.6 }}>
          <strong style={{ color:T.ink2 }}>Refresh</strong> pulls new activities now, instead of waiting for the hour.
          {" "}<strong style={{ color:T.ink2 }}>Renew</strong> re-authorises Garmin and needs the emailed code — only
          necessary about once a year, when the long-lived token expires.
        </div>
        <MfpConnect />
      </Card>
    </Sec>
  );
}

function StatsView({ ana, sub, setSub }) {
  return (
    <div className="fade">
      <SubNav items={[["body","BODY"],["runs","RUNS"],["race","RACE"],["sync","SYNC"]]} value={sub} onChange={setSub} />
      {sub === "body" && <BodyView ana={ana} />}
      {sub === "runs" && <RunsView ui={{ Card, Sec, Chip, Stat, Empty, Tag, SubNav, T }} />}
      {sub === "race" && <RaceView ana={ana} />}
      {sub === "sync" && <div className="narrow"><SyncPanel /></div>}
    </div>
  );
}

const TABS = [
  ["today", "Today",  "◎"],
  ["log",   "Log",    "＋"],
  ["week",  "Week",   "▤"],
  ["stats", "Stats",  "♡"],
];

/* The Fuel card's target for a date, computed exactly as the card computes it —
   for scripts/fuel_target.mjs, which pushes it into MyFitnessPal as the day's goal.
   Same three steps as Dashboard below: analyze → adaptPlan → fuelPlan. */
export function fuelTargetFor(date) {
  const ana = analyze(parseCSV(CSV_DATA));
  const plan = adaptPlan({ ana, health: HEALTH_DATA, hrvBaseline });
  const f = fuelPlan({ ana, plan, health: HEALTH_DATA, date });
  return { date, ...f.target, kg: f.kg, load: Math.round(f.load), why: f.why };
}

export default function Dashboard() {
  const [activities, setActivities] = useState([]);
  const [ana, setAna] = useState(null);
  const [plan, setPlan] = useState(null);
  // The tab survives a reload (pull-to-refresh, a new build arriving), so a
  // refresh never drops him back on Today. sessionStorage: a cold start is Today.
  const keep = (k, d) => { try { return sessionStorage.getItem(k) || d; } catch { return d; } };
  const [view, setViewRaw] = useState(() => keep("dash.view", "today"));
  const [statsSub, setStatsSubRaw] = useState(() => keep("dash.sub", "body"));
  const setView = (v) => { setViewRaw(v); try { sessionStorage.setItem("dash.view", v); } catch {} };
  const setStatsSub = (v) => { setStatsSubRaw(v); try { sessionStorage.setItem("dash.sub", v); } catch {} };
  const go = (v, sub) => { if (sub) setStatsSub(sub); setView(v); };

  useEffect(() => {
    const a = analyze(parseCSV(CSV_DATA));
    setActivities(a.enriched);
    setAna(a);
    // The plan is derived, not stored: every load reconciles the written block
    // against what was actually trained, so it is as fresh as the last sync.
    setPlan(adaptPlan({ ana:a, health:HEALTH_DATA, hrvBaseline }));
  }, []);

  useEffect(() => { window.scrollTo({ top:0, behavior:"smooth" }); }, [view]);

  const daysOut = Math.round((new Date(RACE.dateISO) - new Date(TODAY)) / 86400000);
  const sync = syncState();

  return (
    <>
      <GlobalStyle />
      <div style={{ minHeight:"100vh", background:T.bg, color:T.ink, fontSize:13 }}>

        {/* ── HEADER ──────────────────────────────────────────────────── */}
        <div className="chrome">
          <header className="chrome-bar">
            <div className="wrap chrome-inner">
              <span style={{ fontSize:16, fontWeight:800, letterSpacing:"-0.02em", color:T.ink }}>Training</span>
              <span style={{ width:1, height:14, background:T.line, flexShrink:0 }} />
              <span className="num race-line" style={{ fontSize:10.5, fontWeight:800, letterSpacing:"0.12em",
                color: daysOut <= 0 && RACE.result ? T.ok : T.accentIn }}>
                <span className="race-name">{RACE.name} · </span>
                {daysOut > 0 ? `${daysOut} DAYS · ${RACE.target}`
                  : RACE.result ? `${RACE.result} 🏁`
                  : daysOut === 0 ? `TODAY 🏁 · ${RACE.target}` : `DONE · ${RACE.target}`}
              </span>
              {/* Only a dot while healthy; it names the problem when there is one,
                  so moving the detail to Today cannot hide a broken sync. */}
              <button className="tap" onClick={() => go("stats", "sync")} title={sync.msg}
                style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6, cursor:"pointer", flexShrink:0 }}>
                <span className={sync.tone === "ok" ? "live" : ""} style={{ width:7, height:7, borderRadius:"50%",
                  background:TONE[sync.tone], flexShrink:0 }} />
                {sync.tone !== "ok" && (
                  <span style={{ fontSize:10.5, fontWeight:700, color:TONE[sync.tone], whiteSpace:"nowrap" }}>{sync.short}</span>
                )}
              </button>
            </div>
          </header>

          {/* ── NAV — header row on desktop, bottom bar on phone ───────── */}
          <nav className="mainnav" aria-label="Sections">
            <div className="wrap mainnav-inner">
              {TABS.map(([k, l, icon]) => k === "log" ? (
                /* The logger is its own page and bundle, so it opens offline in
                   the gym and a dashboard error can never take it down. Same
                   origin and same home-screen app, so this is a tab, not a link out. */
                <a key={k} href="/log/" className="tap navbtn">
                  <span className="navicon" aria-hidden="true">{icon}</span>
                  <span>{l}</span>
                </a>
              ) : (
                <button key={k} onClick={() => setView(k)}
                  className={`tap navbtn${view === k ? " is-active" : ""}`}
                  aria-current={view === k ? "page" : undefined}>
                  <span className="navicon" aria-hidden="true">{icon}</span>
                  <span>{l}</span>
                  {view === k && <span className="navdot" />}
                </button>
              ))}
            </div>
          </nav>
        </div>

        {/* ── CONTENT ─────────────────────────────────────────────────── */}
        <main className="wrap main-pad">
          {!ana || !plan ? (
            <Card pad={40}><Empty>Loading training data…</Empty></Card>
          ) : (
            <>
              {view === "today" && <TodayView ana={ana} health={HEALTH_DATA} plan={plan} go={go} />}
              {view === "week"  && <WeekView ana={ana} activities={activities} plan={plan} />}
              {view === "stats" && <StatsView ana={ana} sub={statsSub} setSub={setStatsSub} />}
            </>
          )}
        </main>

        <footer className="wrap foot-pad" style={{ fontSize:10.5, color:T.ink3, lineHeight:1.7 }}>
          <div style={{ borderTop:`1px solid ${T.lineDim}`, paddingTop:16, display:"flex", gap:14, flexWrap:"wrap", justifyContent:"space-between" }}>
            <span>Garmin data synced hourly · {activities.length} activities · {HEALTH_DATA.daily.length} days of wellness</span>
          </div>
        </footer>
      </div>
    </>
  );
}
