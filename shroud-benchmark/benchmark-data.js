/* Auto-generated from verified benchmark JSON artifacts. Do not hand-edit. */
window.SHROUD_BENCHMARK_DATA = {
  "meta": {
    "generatedAt": "2026-12-26 23:43:58",
    "sampleSha256": "e0eaa83f806c0b1ad97644af99d8b7e556774e3003b4ded70ac4539d397421fa",
    "frozenDocs": 1200,
    "scoredDocs": 1194,
    "directSpansScored": 6106,
    "quasiSpansScored": 3965,
    "noMaskSpans": 3199,
    "bootstrapResamples": 1000,
    "bootstrapSeed": 42,
    "cpuBenchDocs": 50,
    "cpuBenchThreads": 4,
    "hardware": "Apple M4 Pro (4 CPU threads, single-process, zero GPU)"
  },
  "presidioSingleLangRef": {
    "coldLoadSec": 0.81,
    "avgSec": 0.0503,
    "peakRssMb": 1233.8
  },
  "datasets": [
    {
      "id": "tab_echr",
      "name": "TAB (Text Anonymization Benchmark, ECHR)",
      "docs": 200,
      "scoredDocs": 200,
      "languages": "EN (European legal rulings)",
      "license": "MIT",
      "url": "https://github.com/NorskRegnesentral/text-anonymization-benchmark",
      "revision": "echr_test + echr_dev (sha256: cd0f0f15\u2026 / 8c3c7306\u2026)",
      "notes": "Real human-annotated European Court of Human Rights rulings with DIRECT, QUASI, and explicit NO_MASK public-agency distractors."
    },
    {
      "id": "gretel_finance",
      "name": "Gretel Multilingual Finance PII",
      "docs": 500,
      "scoredDocs": 500,
      "languages": "IT, DE, FR, ES, EN (100 each)",
      "license": "Apache-2.0",
      "url": "https://huggingface.co/datasets/gretelai/synthetic_pii_finance_multilingual",
      "revision": "7b844d1673",
      "notes": "Balanced European financial documents across 5 languages (test split)."
    },
    {
      "id": "nemotron_pii",
      "name": "NVIDIA Nemotron-PII",
      "docs": 500,
      "scoredDocs": 494,
      "languages": "EN (250 US + 250 Intl)",
      "license": "CC-BY-4.0",
      "url": "https://huggingface.co/datasets/nvidia/Nemotron-PII",
      "revision": "b70ffaf5ff",
      "notes": "Industry-stratified test split (6 rows with 3 duplicate upstream UIDs excluded from scoring)."
    }
  ],
  "models": [
    {
      "id": "shroud_default",
      "name": "Shroud Default",
      "short": "Shroud Default",
      "quadLabel": "Default",
      "group": "shroud",
      "shape": "diamond",
      "footprint": "1.27 GB ONNX",
      "diskMb": 1274.0,
      "runtime": "ONNX Runtime CPU",
      "license": "Commercial (shipped default)",
      "repoUrl": null,
      "repoLabel": "Closed-source local engine",
      "revision": null,
      "summary": "#1 Direct Char F1 (0.771) at 1.72 GB peak RAM and 1.22% overmasking.",
      "cpu": {
        "coldLoadSec": 0.75,
        "avgSec": 0.1896,
        "p95Sec": 0.729,
        "pagesPerMin": 229.6,
        "peakRssMb": 1722.3,
        "threads": 4
      },
      "track1": {
        "spanRecall": 78.5,
        "spanRecallCi": [
          76.46,
          80.38
        ],
        "anyOverlapRecall": 81.17,
        "charRecall": 77.9,
        "charRecallCi": [
          75.78,
          80.1
        ],
        "charLeakage": 22.1,
        "whollyMissed": 1150,
        "leakFreeDocs": 43.93,
        "charPrecision": 76.39,
        "charPrecisionCi": [
          73.28,
          79.8
        ],
        "charF1": 0.7714,
        "charF1Pct": 77.14,
        "charF1Ci": [
          75.02,
          79.32
        ],
        "overmasking": 1.22,
        "byCategory": {
          "person": {
            "spanRecall": 81.09,
            "charRecall": 81.18
          },
          "address": {
            "spanRecall": 71.33,
            "charRecall": 85.56
          },
          "email": {
            "spanRecall": 92.0,
            "charRecall": 94.76
          },
          "phone": {
            "spanRecall": 87.32,
            "charRecall": 87.75
          },
          "url_ip": {
            "spanRecall": 50.0,
            "charRecall": 41.82
          },
          "dob": {
            "spanRecall": 95.12,
            "charRecall": 91.74
          },
          "account_tax_id": {
            "spanRecall": 71.41,
            "charRecall": 78.28
          },
          "secret": {
            "spanRecall": 73.65,
            "charRecall": 79.49
          }
        }
      },
      "track2": {
        "spanRecall": 5.3,
        "spanRecallCi": [
          2.8,
          8.35
        ],
        "charRecall": 4.63,
        "charRecallCi": [
          3.1,
          6.63
        ],
        "combinedF1": 0.6101,
        "byCategory": {
          "organization": {
            "spanRecall": 4.72,
            "charRecall": 4.7
          },
          "job_title": {
            "spanRecall": 0.58,
            "charRecall": 0.15
          },
          "case_code": {
            "spanRecall": 28.61,
            "charRecall": 29.42
          },
          "amount": {
            "spanRecall": 0.34,
            "charRecall": 0.99
          },
          "location_quasi": {
            "spanRecall": 2.29,
            "charRecall": 3.65
          },
          "medical_phi": {
            "spanRecall": 5.0,
            "charRecall": 2.44
          },
          "demographic_other": {
            "spanRecall": 1.43,
            "charRecall": 1.01
          }
        }
      },
      "tab": {
        "spanRecall": 72.97,
        "spanRecallCi": [
          68.26,
          76.79
        ],
        "charRecall": 77.56,
        "charRecallCi": [
          72.58,
          81.45
        ],
        "charLeakage": 22.44,
        "charF1": 0.8214,
        "noMaskFp": 4.75,
        "officialDirectSpan": 59.56,
        "officialDirectOverlap": 60.58,
        "officialDirectChar": 70.98
      },
      "gretel": {
        "spanRecall": 70.75,
        "charRecall": 79.75,
        "charLeakage": 20.25,
        "charF1": 0.6683,
        "byLang": {
          "IT": {
            "spanRecall": 64.47,
            "charRecall": 74.2,
            "charLeakage": 25.8,
            "charF1": 0.5786
          },
          "DE": {
            "spanRecall": 66.57,
            "charRecall": 80.3,
            "charLeakage": 19.7,
            "charF1": 0.5915
          },
          "FR": {
            "spanRecall": 73.97,
            "charRecall": 81.06,
            "charLeakage": 18.94,
            "charF1": 0.676
          },
          "ES": {
            "spanRecall": 65.08,
            "charRecall": 75.57,
            "charLeakage": 24.43,
            "charF1": 0.6882
          },
          "EN": {
            "spanRecall": 83.03,
            "charRecall": 87.18,
            "charLeakage": 12.82,
            "charF1": 0.8114
          }
        }
      },
      "nemotron": {
        "spanRecall": 88.34,
        "charRecall": 76.59,
        "charLeakage": 23.41,
        "charF1": 0.8529,
        "exclUrlSpanRecall": 93.35,
        "exclUrlSpanCi": [
          92.0,
          94.56
        ],
        "exclUrlCharRecall": 93.05,
        "exclUrlCharCi": [
          91.01,
          94.67
        ],
        "exclUrlCharPrecision": 95.75,
        "exclUrlCharF1": 0.9438
      }
    },
    {
      "id": "shroud_deepscan",
      "name": "Shroud Deep-Scan",
      "short": "Shroud Deep-Scan",
      "quadLabel": "Deep-Scan",
      "group": "shroud",
      "shape": "diamond",
      "footprint": "1.27 GB ONNX",
      "diskMb": 1274.0,
      "runtime": "ONNX Runtime CPU",
      "license": "Commercial (high-recall mode)",
      "repoUrl": null,
      "repoLabel": "Closed-source local engine",
      "revision": null,
      "summary": "Lowest canonical direct PII char leakage (16.5%) inside 2.18 GB RAM.",
      "cpu": {
        "coldLoadSec": 0.97,
        "avgSec": 0.6195,
        "p95Sec": 2.995,
        "pagesPerMin": 70.2,
        "peakRssMb": 2180.1,
        "threads": 4
      },
      "track1": {
        "spanRecall": 84.77,
        "spanRecallCi": [
          83.21,
          86.13
        ],
        "anyOverlapRecall": 87.26,
        "charRecall": 83.52,
        "charRecallCi": [
          81.67,
          85.26
        ],
        "charLeakage": 16.48,
        "whollyMissed": 778,
        "leakFreeDocs": 50.46,
        "charPrecision": 58.41,
        "charPrecisionCi": [
          55.22,
          61.59
        ],
        "charF1": 0.6875,
        "charF1Pct": 68.75,
        "charF1Ci": [
          66.4,
          71.12
        ],
        "overmasking": 3.02,
        "byCategory": {
          "person": {
            "spanRecall": 89.52,
            "charRecall": 91.4
          },
          "address": {
            "spanRecall": 89.28,
            "charRecall": 94.72
          },
          "email": {
            "spanRecall": 92.0,
            "charRecall": 94.76
          },
          "phone": {
            "spanRecall": 89.86,
            "charRecall": 90.17
          },
          "url_ip": {
            "spanRecall": 50.35,
            "charRecall": 42.12
          },
          "dob": {
            "spanRecall": 95.93,
            "charRecall": 92.9
          },
          "account_tax_id": {
            "spanRecall": 71.83,
            "charRecall": 78.61
          },
          "secret": {
            "spanRecall": 74.25,
            "charRecall": 79.59
          }
        }
      },
      "track2": {
        "spanRecall": 18.79,
        "spanRecallCi": [
          15.39,
          22.19
        ],
        "charRecall": 15.28,
        "charRecallCi": [
          12.88,
          17.75
        ],
        "combinedF1": 0.5943,
        "byCategory": {
          "organization": {
            "spanRecall": 11.84,
            "charRecall": 11.05
          },
          "job_title": {
            "spanRecall": 5.78,
            "charRecall": 7.62
          },
          "case_code": {
            "spanRecall": 55.52,
            "charRecall": 57.8
          },
          "amount": {
            "spanRecall": 3.73,
            "charRecall": 3.46
          },
          "location_quasi": {
            "spanRecall": 50.18,
            "charRecall": 53.3
          },
          "medical_phi": {
            "spanRecall": 5.0,
            "charRecall": 2.44
          },
          "demographic_other": {
            "spanRecall": 4.64,
            "charRecall": 4.35
          }
        }
      },
      "tab": {
        "spanRecall": 84.74,
        "spanRecallCi": [
          82.53,
          86.56
        ],
        "charRecall": 91.64,
        "charRecallCi": [
          90.43,
          92.6
        ],
        "charLeakage": 8.36,
        "charF1": 0.5534,
        "noMaskFp": 13.69,
        "officialDirectSpan": 63.82,
        "officialDirectOverlap": 64.33,
        "officialDirectChar": 76.43
      },
      "gretel": {
        "spanRecall": 78.27,
        "charRecall": 85.51,
        "charLeakage": 14.49,
        "charF1": 0.6676,
        "byLang": {
          "IT": {
            "spanRecall": 71.63,
            "charRecall": 78.36,
            "charLeakage": 21.64,
            "charF1": 0.5854
          },
          "DE": {
            "spanRecall": 73.31,
            "charRecall": 84.88,
            "charLeakage": 15.12,
            "charF1": 0.5792
          },
          "FR": {
            "spanRecall": 80.55,
            "charRecall": 86.31,
            "charLeakage": 13.69,
            "charF1": 0.6687
          },
          "ES": {
            "spanRecall": 75.38,
            "charRecall": 82.87,
            "charLeakage": 17.13,
            "charF1": 0.6941
          },
          "EN": {
            "spanRecall": 89.56,
            "charRecall": 94.2,
            "charLeakage": 5.8,
            "charF1": 0.8118
          }
        }
      },
      "nemotron": {
        "spanRecall": 89.64,
        "charRecall": 77.36,
        "charLeakage": 22.64,
        "charF1": 0.8461,
        "exclUrlSpanRecall": 94.76,
        "exclUrlSpanCi": [
          93.7,
          95.8
        ],
        "exclUrlCharRecall": 94.12,
        "exclUrlCharCi": [
          92.21,
          95.68
        ],
        "exclUrlCharPrecision": 92.57,
        "exclUrlCharF1": 0.9334
      }
    },
    {
      "id": "shroud_deepscan_domain",
      "name": "Shroud Deep-Scan + Presets",
      "short": "Shroud + Presets",
      "quadLabel": "+ Presets",
      "group": "shroud",
      "shape": "diamond",
      "footprint": "1.27 GB ONNX",
      "diskMb": 1274.0,
      "runtime": "ONNX Runtime CPU",
      "license": "Commercial (GDPR presets)",
      "repoUrl": null,
      "repoLabel": "Closed-source local engine",
      "revision": null,
      "summary": "#1 Direct recall (88.5%) and #1 Track 2 GDPR quasi-identifier recall (59.0%).",
      "cpu": {
        "coldLoadSec": 0.84,
        "avgSec": 0.6936,
        "p95Sec": 3.403,
        "pagesPerMin": 62.8,
        "peakRssMb": 2270.2,
        "threads": 4
      },
      "track1": {
        "spanRecall": 88.45,
        "spanRecallCi": [
          86.93,
          89.87
        ],
        "anyOverlapRecall": 90.94,
        "charRecall": 85.83,
        "charRecallCi": [
          83.86,
          87.6
        ],
        "charLeakage": 14.17,
        "whollyMissed": 553,
        "leakFreeDocs": 66.27,
        "charPrecision": 38.5,
        "charPrecisionCi": [
          36.06,
          41.06
        ],
        "charF1": 0.5316,
        "charF1Pct": 53.16,
        "charF1Ci": [
          50.79,
          55.6
        ],
        "overmasking": 6.95,
        "byCategory": {
          "person": {
            "spanRecall": 90.37,
            "charRecall": 92.84
          },
          "address": {
            "spanRecall": 89.28,
            "charRecall": 94.99
          },
          "email": {
            "spanRecall": 92.0,
            "charRecall": 94.92
          },
          "phone": {
            "spanRecall": 88.41,
            "charRecall": 88.89
          },
          "url_ip": {
            "spanRecall": 50.35,
            "charRecall": 42.36
          },
          "dob": {
            "spanRecall": 95.93,
            "charRecall": 93.28
          },
          "account_tax_id": {
            "spanRecall": 92.47,
            "charRecall": 93.21
          },
          "secret": {
            "spanRecall": 74.25,
            "charRecall": 79.63
          }
        }
      },
      "track2": {
        "spanRecall": 59.04,
        "spanRecallCi": [
          55.64,
          62.09
        ],
        "charRecall": 69.09,
        "charRecallCi": [
          65.84,
          71.75
        ],
        "combinedF1": 0.5992,
        "byCategory": {
          "organization": {
            "spanRecall": 85.48,
            "charRecall": 89.49
          },
          "job_title": {
            "spanRecall": 64.16,
            "charRecall": 79.95
          },
          "case_code": {
            "spanRecall": 52.12,
            "charRecall": 54.74
          },
          "amount": {
            "spanRecall": 43.39,
            "charRecall": 49.78
          },
          "location_quasi": {
            "spanRecall": 56.16,
            "charRecall": 58.81
          },
          "medical_phi": {
            "spanRecall": 65.0,
            "charRecall": 53.66
          },
          "demographic_other": {
            "spanRecall": 14.27,
            "charRecall": 12.05
          }
        }
      },
      "tab": {
        "spanRecall": 96.08,
        "spanRecallCi": [
          94.31,
          97.78
        ],
        "charRecall": 98.55,
        "charRecallCi": [
          98.0,
          99.09
        ],
        "charLeakage": 1.45,
        "charF1": 0.3276,
        "noMaskFp": 73.55,
        "officialDirectSpan": 96.93,
        "officialDirectOverlap": 97.1,
        "officialDirectChar": 98.08
      },
      "gretel": {
        "spanRecall": 79.08,
        "charRecall": 87.29,
        "charLeakage": 12.71,
        "charF1": 0.6289,
        "byLang": {
          "IT": {
            "spanRecall": 72.21,
            "charRecall": 82.0,
            "charLeakage": 18.0,
            "charF1": 0.5632
          },
          "DE": {
            "spanRecall": 73.02,
            "charRecall": 85.08,
            "charLeakage": 14.92,
            "charF1": 0.5545
          },
          "FR": {
            "spanRecall": 82.74,
            "charRecall": 89.52,
            "charLeakage": 10.48,
            "charF1": 0.6298
          },
          "ES": {
            "spanRecall": 76.38,
            "charRecall": 83.6,
            "charLeakage": 16.4,
            "charF1": 0.653
          },
          "EN": {
            "spanRecall": 90.08,
            "charRecall": 95.37,
            "charLeakage": 4.63,
            "charF1": 0.7402
          }
        }
      },
      "nemotron": {
        "spanRecall": 89.84,
        "charRecall": 77.52,
        "charLeakage": 22.48,
        "charF1": 0.7618,
        "exclUrlSpanRecall": 94.98,
        "exclUrlSpanCi": [
          93.8,
          95.97
        ],
        "exclUrlCharRecall": 94.22,
        "exclUrlCharCi": [
          92.36,
          95.82
        ],
        "exclUrlCharPrecision": 72.57,
        "exclUrlCharF1": 0.8199
      }
    },
    {
      "id": "protegrity_pii",
      "name": "Protegrity-PII",
      "short": "Protegrity-PII",
      "quadLabel": "Protegrity",
      "group": "baseline",
      "shape": "circle",
      "footprint": "1.13 GB FP32",
      "diskMb": 1132.5,
      "runtime": "PyTorch CPU",
      "license": "Gated / Custom",
      "repoUrl": "https://huggingface.co/Protegrity/Protegrity-PII",
      "repoLabel": "Protegrity/Protegrity-PII",
      "revision": "4a19abe51d",
      "summary": "Lightweight 1.50 GB anchor; strong on English Nemotron, drops to 20.0% span on TAB legal.",
      "cpu": {
        "coldLoadSec": 2.67,
        "avgSec": 0.1001,
        "p95Sec": 0.465,
        "pagesPerMin": 434.7,
        "peakRssMb": 1495.8,
        "threads": 4
      },
      "track1": {
        "spanRecall": 61.38,
        "spanRecallCi": [
          58.15,
          64.69
        ],
        "anyOverlapRecall": 84.82,
        "charRecall": 82.21,
        "charRecallCi": [
          79.97,
          84.05
        ],
        "charLeakage": 17.79,
        "whollyMissed": 927,
        "leakFreeDocs": 43.93,
        "charPrecision": 62.86,
        "charPrecisionCi": [
          60.28,
          65.5
        ],
        "charF1": 0.7124,
        "charF1Pct": 71.24,
        "charF1Ci": [
          69.24,
          73.13
        ],
        "overmasking": 2.46,
        "byCategory": {
          "person": {
            "spanRecall": 52.75,
            "charRecall": 78.77
          },
          "address": {
            "spanRecall": 35.89,
            "charRecall": 85.79
          },
          "email": {
            "spanRecall": 95.29,
            "charRecall": 97.68
          },
          "phone": {
            "spanRecall": 87.68,
            "charRecall": 88.31
          },
          "url_ip": {
            "spanRecall": 99.3,
            "charRecall": 99.65
          },
          "dob": {
            "spanRecall": 93.5,
            "charRecall": 90.19
          },
          "account_tax_id": {
            "spanRecall": 62.95,
            "charRecall": 66.17
          },
          "secret": {
            "spanRecall": 80.24,
            "charRecall": 46.18
          }
        }
      },
      "track2": {
        "spanRecall": 42.47,
        "spanRecallCi": [
          39.12,
          46.27
        ],
        "charRecall": 55.26,
        "charRecallCi": [
          51.77,
          58.94
        ],
        "combinedF1": 0.7126,
        "byCategory": {
          "organization": {
            "spanRecall": 53.12,
            "charRecall": 67.96
          },
          "job_title": {
            "spanRecall": 61.85,
            "charRecall": 75.65
          },
          "case_code": {
            "spanRecall": 0.0,
            "charRecall": 0.67
          },
          "amount": {
            "spanRecall": 20.34,
            "charRecall": 30.22
          },
          "location_quasi": {
            "spanRecall": 85.56,
            "charRecall": 88.93
          },
          "medical_phi": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "demographic_other": {
            "spanRecall": 14.27,
            "charRecall": 11.32
          }
        }
      },
      "tab": {
        "spanRecall": 20.01,
        "spanRecallCi": [
          15.49,
          24.57
        ],
        "charRecall": 71.94,
        "charRecallCi": [
          68.9,
          74.92
        ],
        "charLeakage": 28.06,
        "charF1": 0.4787,
        "noMaskFp": 38.01,
        "officialDirectSpan": 9.73,
        "officialDirectOverlap": 59.22,
        "officialDirectChar": 62.95
      },
      "gretel": {
        "spanRecall": 58.22,
        "charRecall": 79.47,
        "charLeakage": 20.53,
        "charF1": 0.6957,
        "byLang": {
          "IT": {
            "spanRecall": 55.01,
            "charRecall": 75.66,
            "charLeakage": 24.34,
            "charF1": 0.6365
          },
          "DE": {
            "spanRecall": 55.43,
            "charRecall": 80.73,
            "charLeakage": 19.27,
            "charF1": 0.6584
          },
          "FR": {
            "spanRecall": 55.07,
            "charRecall": 74.43,
            "charLeakage": 25.57,
            "charF1": 0.6976
          },
          "ES": {
            "spanRecall": 53.27,
            "charRecall": 74.78,
            "charLeakage": 25.22,
            "charF1": 0.6904
          },
          "EN": {
            "spanRecall": 71.8,
            "charRecall": 91.23,
            "charLeakage": 8.77,
            "charF1": 0.7837
          }
        }
      },
      "nemotron": {
        "spanRecall": 94.15,
        "charRecall": 90.17,
        "charLeakage": 9.83,
        "charF1": 0.9319,
        "exclUrlSpanRecall": 93.75,
        "exclUrlSpanCi": [
          92.51,
          94.88
        ],
        "exclUrlCharRecall": 86.68,
        "exclUrlCharCi": [
          81.72,
          90.81
        ],
        "exclUrlCharPrecision": 94.98,
        "exclUrlCharF1": 0.9064
      }
    },
    {
      "id": "stock_opf_q4",
      "name": "OpenAI Privacy Filter (Q4)",
      "short": "OpenAI Q4",
      "quadLabel": "OpenAI Q4",
      "group": "baseline",
      "shape": "square",
      "footprint": "0.95 GB Q4 ONNX",
      "diskMb": 945.2,
      "runtime": "ONNX Runtime CPU",
      "license": "Apache-2.0",
      "repoUrl": "https://huggingface.co/openai/privacy-filter",
      "repoLabel": "openai/privacy-filter",
      "revision": "7ffa9a043d",
      "summary": "Quantized upstream baseline; 5.7 pp behind Shroud Default on direct span recall.",
      "cpu": {
        "coldLoadSec": 0.49,
        "avgSec": 0.1217,
        "p95Sec": 0.47,
        "pagesPerMin": 357.6,
        "peakRssMb": 1779.6,
        "threads": 4
      },
      "track1": {
        "spanRecall": 72.76,
        "spanRecallCi": [
          70.51,
          74.85
        ],
        "anyOverlapRecall": 75.16,
        "charRecall": 71.71,
        "charRecallCi": [
          69.53,
          74.09
        ],
        "charLeakage": 28.29,
        "whollyMissed": 1517,
        "leakFreeDocs": 36.21,
        "charPrecision": 79.13,
        "charPrecisionCi": [
          75.87,
          82.49
        ],
        "charF1": 0.7524,
        "charF1Pct": 75.24,
        "charF1Ci": [
          73.17,
          77.37
        ],
        "overmasking": 0.96,
        "byCategory": {
          "person": {
            "spanRecall": 75.01,
            "charRecall": 74.04
          },
          "address": {
            "spanRecall": 61.71,
            "charRecall": 76.71
          },
          "email": {
            "spanRecall": 88.47,
            "charRecall": 91.9
          },
          "phone": {
            "spanRecall": 84.78,
            "charRecall": 85.41
          },
          "url_ip": {
            "spanRecall": 44.01,
            "charRecall": 34.34
          },
          "dob": {
            "spanRecall": 95.12,
            "charRecall": 91.74
          },
          "account_tax_id": {
            "spanRecall": 67.49,
            "charRecall": 74.42
          },
          "secret": {
            "spanRecall": 60.48,
            "charRecall": 73.97
          }
        }
      },
      "track2": {
        "spanRecall": 1.94,
        "spanRecallCi": [
          1.32,
          2.7
        ],
        "charRecall": 2.1,
        "charRecallCi": [
          1.4,
          2.94
        ],
        "combinedF1": 0.5802,
        "byCategory": {
          "organization": {
            "spanRecall": 2.8,
            "charRecall": 2.83
          },
          "job_title": {
            "spanRecall": 0.58,
            "charRecall": 0.15
          },
          "case_code": {
            "spanRecall": 3.68,
            "charRecall": 3.7
          },
          "amount": {
            "spanRecall": 0.0,
            "charRecall": 0.15
          },
          "location_quasi": {
            "spanRecall": 1.06,
            "charRecall": 1.93
          },
          "medical_phi": {
            "spanRecall": 5.0,
            "charRecall": 2.44
          },
          "demographic_other": {
            "spanRecall": 0.95,
            "charRecall": 0.66
          }
        }
      },
      "tab": {
        "spanRecall": 64.57,
        "spanRecallCi": [
          59.08,
          68.98
        ],
        "charRecall": 67.99,
        "charRecallCi": [
          62.41,
          72.71
        ],
        "charLeakage": 32.01,
        "charF1": 0.7734,
        "noMaskFp": 3.78,
        "officialDirectSpan": 51.02,
        "officialDirectOverlap": 51.02,
        "officialDirectChar": 60.68
      },
      "gretel": {
        "spanRecall": 65.31,
        "charRecall": 73.68,
        "charLeakage": 26.32,
        "charF1": 0.6681,
        "byLang": {
          "IT": {
            "spanRecall": 56.73,
            "charRecall": 66.95,
            "charLeakage": 33.05,
            "charF1": 0.567
          },
          "DE": {
            "spanRecall": 62.17,
            "charRecall": 74.55,
            "charLeakage": 25.45,
            "charF1": 0.6052
          },
          "FR": {
            "spanRecall": 70.96,
            "charRecall": 76.81,
            "charLeakage": 23.19,
            "charF1": 0.6917
          },
          "ES": {
            "spanRecall": 60.8,
            "charRecall": 70.75,
            "charLeakage": 29.25,
            "charF1": 0.6871
          },
          "EN": {
            "spanRecall": 75.2,
            "charRecall": 78.93,
            "charLeakage": 21.07,
            "charF1": 0.7906
          }
        }
      },
      "nemotron": {
        "spanRecall": 84.36,
        "charRecall": 72.19,
        "charLeakage": 27.81,
        "charF1": 0.8267,
        "exclUrlSpanRecall": 89.61,
        "exclUrlSpanCi": [
          87.8,
          91.19
        ],
        "exclUrlCharRecall": 90.15,
        "exclUrlCharCi": [
          88.01,
          91.94
        ],
        "exclUrlCharPrecision": 96.39,
        "exclUrlCharF1": 0.9317
      }
    },
    {
      "id": "stock_opf_bf16",
      "name": "OpenAI Privacy Filter (bf16)",
      "short": "OpenAI bf16",
      "quadLabel": "OpenAI bf16",
      "group": "baseline",
      "shape": "square",
      "footprint": "2.83 GB bf16",
      "diskMb": 2826.9,
      "runtime": "PyTorch CPU",
      "license": "Apache-2.0",
      "repoUrl": "https://huggingface.co/openai/privacy-filter",
      "repoLabel": "openai/privacy-filter",
      "revision": "7ffa9a043d",
      "summary": "Full-precision upstream baseline; uses 2.5\u00d7 RAM and runs 10.3\u00d7 slower than Shroud Default.",
      "cpu": {
        "coldLoadSec": 1.71,
        "avgSec": 1.9542,
        "p95Sec": 18.576,
        "pagesPerMin": 22.3,
        "peakRssMb": 4284.9,
        "threads": 4
      },
      "track1": {
        "spanRecall": 71.57,
        "spanRecallCi": [
          69.33,
          73.89
        ],
        "anyOverlapRecall": 74.45,
        "charRecall": 70.9,
        "charRecallCi": [
          68.52,
          73.37
        ],
        "charLeakage": 29.1,
        "whollyMissed": 1560,
        "leakFreeDocs": 34.83,
        "charPrecision": 78.58,
        "charPrecisionCi": [
          75.44,
          82.04
        ],
        "charF1": 0.7454,
        "charF1Pct": 74.54,
        "charF1Ci": [
          72.46,
          76.71
        ],
        "overmasking": 0.98,
        "byCategory": {
          "person": {
            "spanRecall": 73.57,
            "charRecall": 72.85
          },
          "address": {
            "spanRecall": 56.46,
            "charRecall": 74.43
          },
          "email": {
            "spanRecall": 87.76,
            "charRecall": 91.86
          },
          "phone": {
            "spanRecall": 86.23,
            "charRecall": 86.66
          },
          "url_ip": {
            "spanRecall": 44.72,
            "charRecall": 34.28
          },
          "dob": {
            "spanRecall": 95.12,
            "charRecall": 91.74
          },
          "account_tax_id": {
            "spanRecall": 67.29,
            "charRecall": 74.46
          },
          "secret": {
            "spanRecall": 59.88,
            "charRecall": 72.38
          }
        }
      },
      "track2": {
        "spanRecall": 1.56,
        "spanRecallCi": [
          1.07,
          2.12
        ],
        "charRecall": 1.99,
        "charRecallCi": [
          1.31,
          2.74
        ],
        "combinedF1": 0.5742,
        "byCategory": {
          "organization": {
            "spanRecall": 2.74,
            "charRecall": 2.96
          },
          "job_title": {
            "spanRecall": 0.58,
            "charRecall": 0.15
          },
          "case_code": {
            "spanRecall": 0.28,
            "charRecall": 0.15
          },
          "amount": {
            "spanRecall": 0.0,
            "charRecall": 0.15
          },
          "location_quasi": {
            "spanRecall": 0.7,
            "charRecall": 1.74
          },
          "medical_phi": {
            "spanRecall": 5.0,
            "charRecall": 2.44
          },
          "demographic_other": {
            "spanRecall": 0.95,
            "charRecall": 0.66
          }
        }
      },
      "tab": {
        "spanRecall": 62.47,
        "spanRecallCi": [
          57.35,
          67.1
        ],
        "charRecall": 65.91,
        "charRecallCi": [
          60.24,
          70.9
        ],
        "charLeakage": 34.09,
        "charF1": 0.761,
        "noMaskFp": 3.84,
        "officialDirectSpan": 46.93,
        "officialDirectOverlap": 46.93,
        "officialDirectChar": 56.3
      },
      "gretel": {
        "spanRecall": 63.89,
        "charRecall": 73.21,
        "charLeakage": 26.79,
        "charF1": 0.6601,
        "byLang": {
          "IT": {
            "spanRecall": 58.74,
            "charRecall": 69.77,
            "charLeakage": 30.23,
            "charF1": 0.5686
          },
          "DE": {
            "spanRecall": 58.94,
            "charRecall": 72.68,
            "charLeakage": 27.32,
            "charF1": 0.5898
          },
          "FR": {
            "spanRecall": 68.49,
            "charRecall": 75.95,
            "charLeakage": 24.05,
            "charF1": 0.6842
          },
          "ES": {
            "spanRecall": 59.3,
            "charRecall": 70.13,
            "charLeakage": 29.87,
            "charF1": 0.6846
          },
          "EN": {
            "spanRecall": 73.37,
            "charRecall": 77.24,
            "charLeakage": 22.76,
            "charF1": 0.7789
          }
        }
      },
      "nemotron": {
        "spanRecall": 83.99,
        "charRecall": 71.82,
        "charLeakage": 28.18,
        "charF1": 0.8247,
        "exclUrlSpanRecall": 89.21,
        "exclUrlSpanCi": [
          87.3,
          90.74
        ],
        "exclUrlCharRecall": 89.8,
        "exclUrlCharCi": [
          87.7,
          91.54
        ],
        "exclUrlCharPrecision": 96.52,
        "exclUrlCharF1": 0.9304
      }
    },
    {
      "id": "presidio_eu",
      "name": "Microsoft Presidio EU (5 langs)",
      "short": "Presidio EU",
      "quadLabel": "Presidio EU",
      "group": "baseline",
      "shape": "triangle",
      "footprint": "2.84 GB (5\u00d7 spaCy lg)",
      "diskMb": 2840.0,
      "runtime": "spaCy CPU",
      "license": "MIT",
      "repoUrl": "https://github.com/microsoft/presidio",
      "repoLabel": "microsoft/presidio",
      "revision": null,
      "summary": "Fastest CPU throughput, but 4.58 GB RAM for 5 EU languages and 84.3% TAB public-agency FP.",
      "cpu": {
        "coldLoadSec": 7.59,
        "avgSec": 0.0319,
        "p95Sec": 0.138,
        "pagesPerMin": 1366.2,
        "peakRssMb": 4582.8,
        "threads": 4
      },
      "track1": {
        "spanRecall": 53.32,
        "spanRecallCi": [
          50.78,
          55.7
        ],
        "anyOverlapRecall": 78.92,
        "charRecall": 72.38,
        "charRecallCi": [
          70.2,
          74.33
        ],
        "charLeakage": 27.62,
        "whollyMissed": 1287,
        "leakFreeDocs": 19.21,
        "charPrecision": 32.69,
        "charPrecisionCi": [
          30.71,
          34.68
        ],
        "charF1": 0.4504,
        "charF1Pct": 45.04,
        "charF1Ci": [
          43.05,
          47.0
        ],
        "overmasking": 7.56,
        "byCategory": {
          "person": {
            "spanRecall": 53.57,
            "charRecall": 76.08
          },
          "address": {
            "spanRecall": 2.41,
            "charRecall": 47.12
          },
          "email": {
            "spanRecall": 95.76,
            "charRecall": 98.41
          },
          "phone": {
            "spanRecall": 89.13,
            "charRecall": 88.17
          },
          "url_ip": {
            "spanRecall": 85.21,
            "charRecall": 92.23
          },
          "dob": {
            "spanRecall": 93.5,
            "charRecall": 88.8
          },
          "account_tax_id": {
            "spanRecall": 39.63,
            "charRecall": 51.67
          },
          "secret": {
            "spanRecall": 16.17,
            "charRecall": 11.47
          }
        }
      },
      "track2": {
        "spanRecall": 50.06,
        "spanRecallCi": [
          46.35,
          53.68
        ],
        "charRecall": 58.31,
        "charRecallCi": [
          55.02,
          61.6
        ],
        "combinedF1": 0.515,
        "byCategory": {
          "organization": {
            "spanRecall": 67.41,
            "charRecall": 77.81
          },
          "job_title": {
            "spanRecall": 2.89,
            "charRecall": 5.7
          },
          "case_code": {
            "spanRecall": 7.93,
            "charRecall": 9.11
          },
          "amount": {
            "spanRecall": 1.02,
            "charRecall": 2.29
          },
          "location_quasi": {
            "spanRecall": 85.74,
            "charRecall": 87.45
          },
          "medical_phi": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "demographic_other": {
            "spanRecall": 36.39,
            "charRecall": 29.96
          }
        }
      },
      "tab": {
        "spanRecall": 32.34,
        "spanRecallCi": [
          27.68,
          36.98
        ],
        "charRecall": 74.46,
        "charRecallCi": [
          72.18,
          76.51
        ],
        "charLeakage": 25.54,
        "charF1": 0.2731,
        "noMaskFp": 84.25,
        "officialDirectSpan": 16.04,
        "officialDirectOverlap": 60.92,
        "officialDirectChar": 61.79
      },
      "gretel": {
        "spanRecall": 46.62,
        "charRecall": 64.26,
        "charLeakage": 35.74,
        "charF1": 0.412,
        "byLang": {
          "IT": {
            "spanRecall": 51.0,
            "charRecall": 68.62,
            "charLeakage": 31.38,
            "charF1": 0.3681
          },
          "DE": {
            "spanRecall": 42.23,
            "charRecall": 62.3,
            "charLeakage": 37.7,
            "charF1": 0.3909
          },
          "FR": {
            "spanRecall": 45.75,
            "charRecall": 65.53,
            "charLeakage": 34.47,
            "charF1": 0.4045
          },
          "ES": {
            "spanRecall": 41.21,
            "charRecall": 59.69,
            "charLeakage": 40.31,
            "charF1": 0.4298
          },
          "EN": {
            "spanRecall": 53.0,
            "charRecall": 65.53,
            "charLeakage": 34.47,
            "charF1": 0.473
          }
        }
      },
      "nemotron": {
        "spanRecall": 73.75,
        "charRecall": 77.8,
        "charLeakage": 22.2,
        "charF1": 0.764,
        "exclUrlSpanRecall": 73.32,
        "exclUrlSpanCi": [
          70.87,
          75.74
        ],
        "exclUrlCharRecall": 72.71,
        "exclUrlCharCi": [
          67.18,
          77.27
        ],
        "exclUrlCharPrecision": 67.23,
        "exclUrlCharF1": 0.6986
      }
    },
    {
      "id": "gliner_multi_pii_v1",
      "name": "GLiNER-Multi-PII v1",
      "short": "GLiNER-Multi",
      "quadLabel": "GLiNER-Multi",
      "group": "baseline",
      "shape": "circle",
      "footprint": "1.16 GB FP32",
      "diskMb": 1155.9,
      "runtime": "PyTorch CPU",
      "license": "Apache-2.0",
      "repoUrl": "https://huggingface.co/urchade/gliner_multi_pii-v1",
      "repoLabel": "urchade/gliner_multi_pii-v1",
      "revision": "1fcf13e85f",
      "summary": "Strong multilingual recall, but 7.15% non-entity overmasking and 59.7% TAB public-agency FP.",
      "cpu": {
        "coldLoadSec": 6.77,
        "avgSec": 0.3651,
        "p95Sec": 1.816,
        "pagesPerMin": 119.2,
        "peakRssMb": 2813.3,
        "threads": 4
      },
      "track1": {
        "spanRecall": 76.48,
        "spanRecallCi": [
          74.86,
          77.9
        ],
        "anyOverlapRecall": 77.84,
        "charRecall": 73.73,
        "charRecallCi": [
          71.3,
          76.0
        ],
        "charLeakage": 26.27,
        "whollyMissed": 1353,
        "leakFreeDocs": 30.79,
        "charPrecision": 34.35,
        "charPrecisionCi": [
          32.18,
          36.51
        ],
        "charF1": 0.4687,
        "charF1Pct": 46.87,
        "charF1Ci": [
          44.76,
          48.98
        ],
        "overmasking": 7.15,
        "byCategory": {
          "person": {
            "spanRecall": 86.75,
            "charRecall": 89.54
          },
          "address": {
            "spanRecall": 78.56,
            "charRecall": 82.27
          },
          "email": {
            "spanRecall": 85.65,
            "charRecall": 86.55
          },
          "phone": {
            "spanRecall": 95.29,
            "charRecall": 95.62
          },
          "url_ip": {
            "spanRecall": 45.07,
            "charRecall": 32.82
          },
          "dob": {
            "spanRecall": 98.37,
            "charRecall": 98.46
          },
          "account_tax_id": {
            "spanRecall": 40.04,
            "charRecall": 45.11
          },
          "secret": {
            "spanRecall": 55.69,
            "charRecall": 38.64
          }
        }
      },
      "track2": {
        "spanRecall": 50.59,
        "spanRecallCi": [
          46.63,
          54.92
        ],
        "charRecall": 64.8,
        "charRecallCi": [
          60.93,
          68.54
        ],
        "combinedF1": 0.544,
        "byCategory": {
          "organization": {
            "spanRecall": 90.9,
            "charRecall": 92.83
          },
          "job_title": {
            "spanRecall": 65.32,
            "charRecall": 72.39
          },
          "case_code": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "amount": {
            "spanRecall": 41.36,
            "charRecall": 47.41
          },
          "location_quasi": {
            "spanRecall": 11.09,
            "charRecall": 16.75
          },
          "medical_phi": {
            "spanRecall": 10.0,
            "charRecall": 4.88
          },
          "demographic_other": {
            "spanRecall": 17.48,
            "charRecall": 17.31
          }
        }
      },
      "tab": {
        "spanRecall": 82.14,
        "spanRecallCi": [
          80.24,
          83.95
        ],
        "charRecall": 88.67,
        "charRecallCi": [
          87.38,
          89.9
        ],
        "charLeakage": 11.33,
        "charF1": 0.2852,
        "noMaskFp": 59.74,
        "officialDirectSpan": 59.22,
        "officialDirectOverlap": 59.73,
        "officialDirectChar": 73.12
      },
      "gretel": {
        "spanRecall": 74.46,
        "charRecall": 77.98,
        "charLeakage": 22.02,
        "charF1": 0.5954,
        "byLang": {
          "IT": {
            "spanRecall": 77.36,
            "charRecall": 82.92,
            "charLeakage": 17.08,
            "charF1": 0.6574
          },
          "DE": {
            "spanRecall": 68.62,
            "charRecall": 76.65,
            "charLeakage": 23.35,
            "charF1": 0.6106
          },
          "FR": {
            "spanRecall": 83.01,
            "charRecall": 84.18,
            "charLeakage": 15.82,
            "charF1": 0.6235
          },
          "ES": {
            "spanRecall": 66.83,
            "charRecall": 71.67,
            "charLeakage": 28.33,
            "charF1": 0.5538
          },
          "EN": {
            "spanRecall": 76.76,
            "charRecall": 75.45,
            "charLeakage": 24.55,
            "charF1": 0.5489
          }
        }
      },
      "nemotron": {
        "spanRecall": 73.83,
        "charRecall": 61.93,
        "charLeakage": 38.07,
        "charF1": 0.6688,
        "exclUrlSpanRecall": 76.66,
        "exclUrlSpanCi": [
          74.34,
          78.71
        ],
        "exclUrlCharRecall": 73.0,
        "exclUrlCharCi": [
          68.31,
          77.25
        ],
        "exclUrlCharPrecision": 69.61,
        "exclUrlCharF1": 0.7126
      }
    },
    {
      "id": "gliner2_pii_multi",
      "name": "Fastino GLiNER2-PII-Multi",
      "short": "GLiNER2",
      "quadLabel": "GLiNER2",
      "group": "baseline",
      "shape": "circle",
      "footprint": "1.25 GB FP32",
      "diskMb": 1245.1,
      "runtime": "PyTorch CPU",
      "license": "Apache-2.0",
      "repoUrl": "https://huggingface.co/fastino/gliner2-privacy-filter-PII-multi",
      "repoLabel": "fastino/gliner2-privacy-filter-PII-multi",
      "revision": "bb79244e18",
      "summary": "3.19 GB peak RAM and highest non-entity overmasking (7.96%) across the benchmark.",
      "cpu": {
        "coldLoadSec": 6.36,
        "avgSec": 0.3871,
        "p95Sec": 1.776,
        "pagesPerMin": 112.4,
        "peakRssMb": 3189.4,
        "threads": 4
      },
      "track1": {
        "spanRecall": 62.46,
        "spanRecallCi": [
          59.93,
          65.07
        ],
        "anyOverlapRecall": 80.27,
        "charRecall": 75.15,
        "charRecallCi": [
          73.43,
          76.84
        ],
        "charLeakage": 24.85,
        "whollyMissed": 1205,
        "leakFreeDocs": 33.46,
        "charPrecision": 32.37,
        "charPrecisionCi": [
          30.06,
          34.53
        ],
        "charF1": 0.4525,
        "charF1Pct": 45.25,
        "charF1Ci": [
          42.84,
          47.45
        ],
        "overmasking": 7.96,
        "byCategory": {
          "person": {
            "spanRecall": 56.45,
            "charRecall": 79.88
          },
          "address": {
            "spanRecall": 74.4,
            "charRecall": 80.18
          },
          "email": {
            "spanRecall": 96.71,
            "charRecall": 98.86
          },
          "phone": {
            "spanRecall": 97.1,
            "charRecall": 96.36
          },
          "url_ip": {
            "spanRecall": 42.61,
            "charRecall": 43.93
          },
          "dob": {
            "spanRecall": 99.19,
            "charRecall": 99.0
          },
          "account_tax_id": {
            "spanRecall": 54.49,
            "charRecall": 59.17
          },
          "secret": {
            "spanRecall": 61.08,
            "charRecall": 66.48
          }
        }
      },
      "track2": {
        "spanRecall": 48.68,
        "spanRecallCi": [
          44.56,
          52.56
        ],
        "charRecall": 64.61,
        "charRecallCi": [
          60.71,
          68.24
        ],
        "combinedF1": 0.528,
        "byCategory": {
          "organization": {
            "spanRecall": 87.17,
            "charRecall": 91.9
          },
          "job_title": {
            "spanRecall": 70.52,
            "charRecall": 82.54
          },
          "case_code": {
            "spanRecall": 0.28,
            "charRecall": 0.15
          },
          "amount": {
            "spanRecall": 36.95,
            "charRecall": 44.82
          },
          "location_quasi": {
            "spanRecall": 8.8,
            "charRecall": 13.02
          },
          "medical_phi": {
            "spanRecall": 5.0,
            "charRecall": 2.44
          },
          "demographic_other": {
            "spanRecall": 18.07,
            "charRecall": 19.07
          }
        }
      },
      "tab": {
        "spanRecall": 29.91,
        "spanRecallCi": [
          25.14,
          35.01
        ],
        "charRecall": 73.91,
        "charRecallCi": [
          71.9,
          75.73
        ],
        "charLeakage": 26.09,
        "charF1": 0.231,
        "noMaskFp": 69.96,
        "officialDirectSpan": 24.23,
        "officialDirectOverlap": 59.73,
        "officialDirectChar": 64.19
      },
      "gretel": {
        "spanRecall": 71.51,
        "charRecall": 79.02,
        "charLeakage": 20.98,
        "charF1": 0.5505,
        "byLang": {
          "IT": {
            "spanRecall": 73.35,
            "charRecall": 80.69,
            "charLeakage": 19.31,
            "charF1": 0.563
          },
          "DE": {
            "spanRecall": 61.88,
            "charRecall": 74.62,
            "charLeakage": 25.38,
            "charF1": 0.5219
          },
          "FR": {
            "spanRecall": 69.32,
            "charRecall": 78.69,
            "charLeakage": 21.31,
            "charF1": 0.5525
          },
          "ES": {
            "spanRecall": 65.83,
            "charRecall": 71.7,
            "charLeakage": 28.3,
            "charF1": 0.5368
          },
          "EN": {
            "spanRecall": 86.42,
            "charRecall": 88.92,
            "charLeakage": 11.08,
            "charF1": 0.5722
          }
        }
      },
      "nemotron": {
        "spanRecall": 79.64,
        "charRecall": 72.71,
        "charLeakage": 27.29,
        "charF1": 0.741,
        "exclUrlSpanRecall": 83.09,
        "exclUrlSpanCi": [
          81.17,
          85.0
        ],
        "exclUrlCharRecall": 82.58,
        "exclUrlCharCi": [
          80.1,
          84.8
        ],
        "exclUrlCharPrecision": 71.92,
        "exclUrlCharF1": 0.7688
      }
    },
    {
      "id": "nvidia_gliner_pii",
      "name": "NVIDIA GLiNER-PII*",
      "short": "NVIDIA GLiNER*",
      "quadLabel": "NVIDIA*",
      "group": "baseline",
      "shape": "circle",
      "footprint": "1.79 GB FP32",
      "diskMb": 1793.1,
      "runtime": "PyTorch CPU",
      "license": "Custom (EN-only, Nemotron train*)",
      "repoUrl": "https://huggingface.co/nvidia/gliner-pii",
      "repoLabel": "nvidia/gliner-pii",
      "revision": "bd23e8ef44",
      "summary": "EN-only & trained on Nemotron-PII; splits first/last name spaces (49.2% span vs 69.3% char).",
      "cpu": {
        "coldLoadSec": 6.54,
        "avgSec": 0.906,
        "p95Sec": 4.185,
        "pagesPerMin": 48.0,
        "peakRssMb": 4439.1,
        "threads": 4
      },
      "track1": {
        "spanRecall": 49.21,
        "spanRecallCi": [
          45.91,
          52.69
        ],
        "anyOverlapRecall": 85.34,
        "charRecall": 69.26,
        "charRecallCi": [
          67.13,
          71.12
        ],
        "charLeakage": 30.74,
        "whollyMissed": 895,
        "leakFreeDocs": 27.39,
        "charPrecision": 61.15,
        "charPrecisionCi": [
          58.46,
          63.73
        ],
        "charF1": 0.6495,
        "charF1Pct": 64.95,
        "charF1Ci": [
          63.1,
          66.78
        ],
        "overmasking": 2.23,
        "byCategory": {
          "person": {
            "spanRecall": 31.98,
            "charRecall": 74.18
          },
          "address": {
            "spanRecall": 69.15,
            "charRecall": 78.41
          },
          "email": {
            "spanRecall": 76.24,
            "charRecall": 84.6
          },
          "phone": {
            "spanRecall": 96.01,
            "charRecall": 94.82
          },
          "url_ip": {
            "spanRecall": 51.06,
            "charRecall": 33.08
          },
          "dob": {
            "spanRecall": 95.93,
            "charRecall": 93.59
          },
          "account_tax_id": {
            "spanRecall": 63.36,
            "charRecall": 66.68
          },
          "secret": {
            "spanRecall": 80.24,
            "charRecall": 45.76
          }
        }
      },
      "track2": {
        "spanRecall": 24.11,
        "spanRecallCi": [
          21.06,
          27.38
        ],
        "charRecall": 30.93,
        "charRecallCi": [
          27.08,
          35.03
        ],
        "combinedF1": 0.6013,
        "byCategory": {
          "organization": {
            "spanRecall": 38.95,
            "charRecall": 40.25
          },
          "job_title": {
            "spanRecall": 87.28,
            "charRecall": 88.6
          },
          "case_code": {
            "spanRecall": 1.13,
            "charRecall": 1.19
          },
          "amount": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "location_quasi": {
            "spanRecall": 4.05,
            "charRecall": 6.1
          },
          "medical_phi": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "demographic_other": {
            "spanRecall": 13.08,
            "charRecall": 13.84
          }
        }
      },
      "tab": {
        "spanRecall": 5.09,
        "spanRecallCi": [
          3.13,
          7.31
        ],
        "charRecall": 66.18,
        "charRecallCi": [
          64.57,
          67.7
        ],
        "charLeakage": 33.82,
        "charF1": 0.4877,
        "noMaskFp": 11.38,
        "officialDirectSpan": 1.54,
        "officialDirectOverlap": 63.48,
        "officialDirectChar": 56.88
      },
      "gretel": {
        "spanRecall": 42.27,
        "charRecall": 73.09,
        "charLeakage": 26.91,
        "charF1": 0.6684,
        "byLang": {
          "IT": {
            "spanRecall": 36.68,
            "charRecall": 70.79,
            "charLeakage": 29.21,
            "charF1": 0.6337
          },
          "DE": {
            "spanRecall": 36.07,
            "charRecall": 71.1,
            "charLeakage": 28.9,
            "charF1": 0.634
          },
          "FR": {
            "spanRecall": 47.95,
            "charRecall": 75.41,
            "charLeakage": 24.59,
            "charF1": 0.6854
          },
          "ES": {
            "spanRecall": 37.44,
            "charRecall": 64.22,
            "charLeakage": 35.78,
            "charF1": 0.6477
          },
          "EN": {
            "spanRecall": 52.48,
            "charRecall": 83.6,
            "charLeakage": 16.4,
            "charF1": 0.7282
          }
        }
      },
      "nemotron": {
        "spanRecall": 86.83,
        "charRecall": 67.88,
        "charLeakage": 32.12,
        "charF1": 0.7703,
        "exclUrlSpanRecall": 90.44,
        "exclUrlSpanCi": [
          88.78,
          91.93
        ],
        "exclUrlCharRecall": 81.66,
        "exclUrlCharCi": [
          76.78,
          85.87
        ],
        "exclUrlCharPrecision": 87.68,
        "exclUrlCharF1": 0.8456
      }
    },
    {
      "id": "piiranha_v1",
      "name": "Piiranha v1",
      "short": "Piiranha v1",
      "quadLabel": "Piiranha",
      "group": "baseline",
      "shape": "triangle",
      "footprint": "1.13 GB FP32",
      "diskMb": 1133.6,
      "runtime": "PyTorch CPU",
      "license": "CC-BY-NC-ND-4.0 (Non-commercial)",
      "repoUrl": "https://huggingface.co/iiiorg/piiranha-v1-detect-personal-information",
      "repoLabel": "iiiorg/piiranha-v1-detect-personal-information",
      "revision": "255acde67a",
      "summary": "Highest precision (89.0%), but misses 55.2% of direct PII characters; non-commercial license.",
      "cpu": {
        "coldLoadSec": 1.76,
        "avgSec": 0.2587,
        "p95Sec": 1.242,
        "pagesPerMin": 168.3,
        "peakRssMb": 1669.8,
        "threads": 4
      },
      "track1": {
        "spanRecall": 29.07,
        "spanRecallCi": [
          26.6,
          31.65
        ],
        "anyOverlapRecall": 58.94,
        "charRecall": 44.8,
        "charRecallCi": [
          42.66,
          46.82
        ],
        "charLeakage": 55.2,
        "whollyMissed": 2507,
        "leakFreeDocs": 5.97,
        "charPrecision": 88.96,
        "charPrecisionCi": [
          87.38,
          90.44
        ],
        "charF1": 0.5959,
        "charF1Pct": 59.59,
        "charF1Ci": [
          57.63,
          61.44
        ],
        "overmasking": 0.28,
        "byCategory": {
          "person": {
            "spanRecall": 22.64,
            "charRecall": 45.65
          },
          "address": {
            "spanRecall": 1.97,
            "charRecall": 64.39
          },
          "email": {
            "spanRecall": 46.35,
            "charRecall": 63.85
          },
          "phone": {
            "spanRecall": 75.72,
            "charRecall": 79.03
          },
          "url_ip": {
            "spanRecall": 11.62,
            "charRecall": 3.89
          },
          "dob": {
            "spanRecall": 95.12,
            "charRecall": 91.74
          },
          "account_tax_id": {
            "spanRecall": 42.52,
            "charRecall": 46.3
          },
          "secret": {
            "spanRecall": 16.17,
            "charRecall": 9.44
          }
        }
      },
      "track2": {
        "spanRecall": 10.06,
        "spanRecallCi": [
          8.66,
          11.53
        ],
        "charRecall": 11.12,
        "charRecallCi": [
          9.71,
          12.62
        ],
        "combinedF1": 0.4752,
        "byCategory": {
          "organization": {
            "spanRecall": 2.86,
            "charRecall": 8.98
          },
          "job_title": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "case_code": {
            "spanRecall": 0.57,
            "charRecall": 2.13
          },
          "amount": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "location_quasi": {
            "spanRecall": 58.63,
            "charRecall": 61.84
          },
          "medical_phi": {
            "spanRecall": 0.0,
            "charRecall": 0.0
          },
          "demographic_other": {
            "spanRecall": 1.78,
            "charRecall": 1.31
          }
        }
      },
      "tab": {
        "spanRecall": 1.55,
        "spanRecallCi": [
          0.78,
          2.44
        ],
        "charRecall": 36.16,
        "charRecallCi": [
          33.34,
          39.59
        ],
        "charLeakage": 63.84,
        "charF1": 0.5021,
        "noMaskFp": 5.94,
        "officialDirectSpan": 2.22,
        "officialDirectOverlap": 51.02,
        "officialDirectChar": 45.52
      },
      "gretel": {
        "spanRecall": 17.21,
        "charRecall": 50.69,
        "charLeakage": 49.31,
        "charF1": 0.6319,
        "byLang": {
          "IT": {
            "spanRecall": 18.62,
            "charRecall": 49.42,
            "charLeakage": 50.58,
            "charF1": 0.6214
          },
          "DE": {
            "spanRecall": 12.9,
            "charRecall": 52.2,
            "charLeakage": 47.8,
            "charF1": 0.6211
          },
          "FR": {
            "spanRecall": 12.05,
            "charRecall": 48.03,
            "charLeakage": 51.97,
            "charF1": 0.6134
          },
          "ES": {
            "spanRecall": 18.59,
            "charRecall": 44.78,
            "charLeakage": 55.22,
            "charF1": 0.5845
          },
          "EN": {
            "spanRecall": 23.24,
            "charRecall": 59.06,
            "charLeakage": 40.94,
            "charF1": 0.71
          }
        }
      },
      "nemotron": {
        "spanRecall": 58.15,
        "charRecall": 44.87,
        "charLeakage": 55.13,
        "charF1": 0.6158,
        "exclUrlSpanRecall": 63.01,
        "exclUrlSpanCi": [
          60.19,
          65.57
        ],
        "exclUrlCharRecall": 61.33,
        "exclUrlCharCi": [
          56.36,
          65.66
        ],
        "exclUrlCharPrecision": 98.12,
        "exclUrlCharF1": 0.7548
      }
    }
  ],
  "stressSuite": {
    "generatedAt": "2026-12-24 22:40:22",
    "totalDocs": 233,
    "cleanDocs": 193,
    "tiers": [
      {
        "id": "1_historical_en",
        "label": "Tier 1 \u00b7 Historical EN",
        "docs": 40
      },
      {
        "id": "2_bakeoff_v2",
        "label": "Tier 2 \u00b7 Multilingual Business",
        "docs": 114
      },
      {
        "id": "3_long_context_v1",
        "label": "Tier 3 \u00b7 Long Dossiers (~5.8k tok)",
        "docs": 20
      },
      {
        "id": "4_hard_cases_v1",
        "label": "Tier 4 \u00b7 Adversarial Stress",
        "docs": 19
      },
      {
        "id": "5_messy_realworld_v1",
        "label": "Tier 5 \u00b7 Messy OCR / 2-Col / IT",
        "docs": 40
      }
    ],
    "systems": [
      {
        "id": "stock_opf",
        "name": "OpenAI Privacy Filter (Q4)",
        "group": "baseline",
        "tiers2to5": {
          "docs": 193,
          "goldSpans": 3994,
          "spanRecall": 72.88,
          "charRecall": 81.78,
          "charLeakage": 18.22,
          "whollyMissed": 922,
          "leakFreeDocs": 30.18,
          "charPrecision": 91.1,
          "charF1": 0.8619
        },
        "messyDirectId": {
          "spanRecall": 65.6,
          "charLeakage": 23.28,
          "whollyMissed": 535
        },
        "byTier": {
          "1_historical_en": {
            "label": "Tier 1 \u00b7 Historical EN",
            "docs": 40,
            "spanRecall": 89.06,
            "charLeakage": 4.68,
            "leakFreeDocs": 62.5,
            "charF1": 0.973
          },
          "2_bakeoff_v2": {
            "label": "Tier 2 \u00b7 Multilingual Business",
            "docs": 114,
            "spanRecall": 88.33,
            "charLeakage": 7.14,
            "leakFreeDocs": 47.92,
            "charF1": 0.918
          },
          "3_long_context_v1": {
            "label": "Tier 3 \u00b7 Long Dossiers (~5.8k tok)",
            "docs": 20,
            "spanRecall": 75.76,
            "charLeakage": 17.82,
            "leakFreeDocs": 5.0,
            "charF1": 0.8941
          },
          "4_hard_cases_v1": {
            "label": "Tier 4 \u00b7 Adversarial Stress",
            "docs": 19,
            "spanRecall": 77.52,
            "charLeakage": 15.3,
            "leakFreeDocs": 23.53,
            "charF1": 0.8417
          },
          "5_messy_realworld_v1": {
            "label": "Tier 5 \u00b7 Messy OCR / 2-Col / IT",
            "docs": 40,
            "spanRecall": 66.5,
            "charLeakage": 23.96,
            "leakFreeDocs": 0.0,
            "charF1": 0.8239
          }
        }
      },
      {
        "id": "shroud_default",
        "name": "Shroud Default",
        "group": "shroud",
        "tiers2to5": {
          "docs": 193,
          "goldSpans": 3994,
          "spanRecall": 92.91,
          "charRecall": 96.53,
          "charLeakage": 3.47,
          "whollyMissed": 233,
          "leakFreeDocs": 61.54,
          "charPrecision": 89.99,
          "charF1": 0.9314
        },
        "messyDirectId": {
          "spanRecall": 93.48,
          "charLeakage": 3.49,
          "whollyMissed": 78
        },
        "byTier": {
          "1_historical_en": {
            "label": "Tier 1 \u00b7 Historical EN",
            "docs": 40,
            "spanRecall": 65.62,
            "charLeakage": 45.97,
            "leakFreeDocs": 0.0,
            "charF1": 0.699
          },
          "2_bakeoff_v2": {
            "label": "Tier 2 \u00b7 Multilingual Business",
            "docs": 114,
            "spanRecall": 97.39,
            "charLeakage": 1.12,
            "leakFreeDocs": 86.46,
            "charF1": 0.9372
          },
          "3_long_context_v1": {
            "label": "Tier 3 \u00b7 Long Dossiers (~5.8k tok)",
            "docs": 20,
            "spanRecall": 94.38,
            "charLeakage": 1.73,
            "leakFreeDocs": 25.0,
            "charF1": 0.975
          },
          "4_hard_cases_v1": {
            "label": "Tier 4 \u00b7 Adversarial Stress",
            "docs": 19,
            "spanRecall": 92.83,
            "charLeakage": 3.25,
            "leakFreeDocs": 64.71,
            "charF1": 0.8839
          },
          "5_messy_realworld_v1": {
            "label": "Tier 5 \u00b7 Messy OCR / 2-Col / IT",
            "docs": 40,
            "spanRecall": 91.02,
            "charLeakage": 5.33,
            "leakFreeDocs": 13.89,
            "charF1": 0.9192
          }
        }
      },
      {
        "id": "shroud_deepscan",
        "name": "Shroud Deep-Scan",
        "group": "shroud",
        "tiers2to5": {
          "docs": 193,
          "goldSpans": 3994,
          "spanRecall": 95.39,
          "charRecall": 97.86,
          "charLeakage": 2.14,
          "whollyMissed": 155,
          "leakFreeDocs": 72.19,
          "charPrecision": 86.1,
          "charF1": 0.916
        },
        "messyDirectId": {
          "spanRecall": 95.87,
          "charLeakage": 1.88,
          "whollyMissed": 50
        },
        "byTier": {
          "1_historical_en": {
            "label": "Tier 1 \u00b7 Historical EN",
            "docs": 40,
            "spanRecall": 76.56,
            "charLeakage": 43.23,
            "leakFreeDocs": 25.0,
            "charF1": 0.7216
          },
          "2_bakeoff_v2": {
            "label": "Tier 2 \u00b7 Multilingual Business",
            "docs": 114,
            "spanRecall": 99.39,
            "charLeakage": 0.27,
            "leakFreeDocs": 96.88,
            "charF1": 0.9247
          },
          "3_long_context_v1": {
            "label": "Tier 3 \u00b7 Long Dossiers (~5.8k tok)",
            "docs": 20,
            "spanRecall": 97.19,
            "charLeakage": 0.73,
            "leakFreeDocs": 50.0,
            "charF1": 0.9505
          },
          "4_hard_cases_v1": {
            "label": "Tier 4 \u00b7 Adversarial Stress",
            "docs": 19,
            "spanRecall": 95.77,
            "charLeakage": 1.88,
            "leakFreeDocs": 76.47,
            "charF1": 0.8778
          },
          "5_messy_realworld_v1": {
            "label": "Tier 5 \u00b7 Messy OCR / 2-Col / IT",
            "docs": 40,
            "spanRecall": 93.45,
            "charLeakage": 3.64,
            "leakFreeDocs": 16.67,
            "charF1": 0.9045
          }
        }
      },
      {
        "id": "shroud_strict_auto",
        "name": "Shroud Strict Auto (Preview)",
        "group": "shroud",
        "tiers2to5": {
          "docs": 193,
          "goldSpans": 3994,
          "spanRecall": 96.72,
          "charRecall": 98.41,
          "charLeakage": 1.59,
          "whollyMissed": 107,
          "leakFreeDocs": 78.7,
          "charPrecision": 83.79,
          "charF1": 0.9051
        },
        "messyDirectId": {
          "spanRecall": 96.85,
          "charLeakage": 1.45,
          "whollyMissed": 36
        },
        "byTier": {
          "1_historical_en": {
            "label": "Tier 1 \u00b7 Historical EN",
            "docs": 40,
            "spanRecall": 76.56,
            "charLeakage": 43.23,
            "leakFreeDocs": 25.0,
            "charF1": 0.7216
          },
          "2_bakeoff_v2": {
            "label": "Tier 2 \u00b7 Multilingual Business",
            "docs": 114,
            "spanRecall": 99.54,
            "charLeakage": 0.2,
            "leakFreeDocs": 97.92,
            "charF1": 0.9177
          },
          "3_long_context_v1": {
            "label": "Tier 3 \u00b7 Long Dossiers (~5.8k tok)",
            "docs": 20,
            "spanRecall": 99.41,
            "charLeakage": 0.17,
            "leakFreeDocs": 80.0,
            "charF1": 0.9456
          },
          "4_hard_cases_v1": {
            "label": "Tier 4 \u00b7 Adversarial Stress",
            "docs": 19,
            "spanRecall": 97.39,
            "charLeakage": 0.73,
            "leakFreeDocs": 88.24,
            "charF1": 0.8655
          },
          "5_messy_realworld_v1": {
            "label": "Tier 5 \u00b7 Messy OCR / 2-Col / IT",
            "docs": 40,
            "spanRecall": 94.73,
            "charLeakage": 2.99,
            "leakFreeDocs": 22.22,
            "charF1": 0.8898
          }
        }
      }
    ]
  }
};
