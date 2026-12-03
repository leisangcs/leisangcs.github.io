import { Github, Twitter, Linkedin, Mail, MapPin, GraduationCap, Building2, Globe } from "lucide-react";

export interface Publication {
  id?: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  citations?: number;
  tags?: string[];
  pdfUrl?: string;
  officialUrl?: string;
  codeUrl?: string;
  highlight?: {
    order: number;
    topic: string;
    venue: string;
    figure: string;
    width: number;
    height: number;
    figureAlt: string;
    points: [string, string];
  };
}

export interface Profile {
  name: string;
  chineseName: string;
  title: string;
  affiliation: string;
  email: string;
  social?: {
    googleScholar?: string;
    dblp?: string;
    orcid?: string;
    github?: string;
  };
  location: string;
  bio: Array<string | { text: string; href: string }>;
  avatar: string;
  researchInterests: string[];
}

const minXuHomepage = "https://profiles.uts.edu.au/Min.Xu";
const xindongWuHomepage = "https://xwu.zhonghuapu.com/";

export const profile: Profile = {
  name: "Lei Sang",
  chineseName: "桑磊",
  title: "Associate Professor",
  affiliation: "School of Computer Science and Technology, Anhui University",
  email: "sanglei # ahu.edu.cn",
  social: {
    googleScholar: "https://scholar.google.com/citations?user=WkbOdHQAAAAJ&hl=en",
    dblp: "https://dblp.dagstuhl.de/pid/194/4619-1.html",
    orcid: "https://orcid.org/0009-0007-1480-6522",
    github: "https://github.com/leisangcs",
  },
  location: "Hefei, China",
  bio: [
    "Lei Sang earned doctoral degrees from the University of Technology Sydney and Hefei University of Technology in 2021, under the supervision of Professors ",
    { text: "Min Xu", href: minXuHomepage },
    " and ",
    { text: "Xindong Wu", href: xindongWuHomepage },
    ", respectively. His research focuses on data mining, recommender systems, and graph data analysis. He has led three research projects as principal investigator. The National Natural Science Foundation of China funded two of them, one through its General Program and one through its Young Scientists Fund. The Natural Science Foundation of Anhui Province funded the third. He has also contributed to several funded research projects in China and abroad. In recent years, he has published more than 20 papers in international journals and at conferences, including IEEE TKDE, ACM TOIS, SIGIR, KDD, and WWW. He has reviewed papers for IEEE TKDE, ACM TOIS, TMM, TNNLS, KDD, and AAAI. He serves on the Technical Committee on Social Media Processing of the Chinese Information Processing Society of China. As a core team member, he worked on health information recommendation for INTERACT Technology in Australia and contributed to recommendation algorithm research and system development for the Zhuanzhi platform (www.zhuanzhi.ai). He received an award at the 14th Chunhui Cup Innovation and Entrepreneurship Competition for Chinese Overseas Students for his work on the project “Intelligent Analysis and Recommendation of Online Educational Videos.” He and Professor Yiwen Zhang co-advised DISCO.AHU, the Anhui University team that placed second worldwide in the Multimodal CTR Prediction Challenge at the WWW 2025 EReL@MIR Workshop.",
    "\n\n2021年博士毕业于悉尼科技大学和合肥工业大学，获得双博士学位，分别师从",
    { text: "Min Xu", href: minXuHomepage },
    "教授和",
    { text: "吴信东", href: xindongWuHomepage },
    "教授。长期从事数据挖掘、推荐系统、图数据分析等方向的研究。近年来在国际期刊和会议发表多篇论文，主持国家自然科学基金面上项目1项、青年基金项目1项和安徽省自然科学基金项目1项，并参加多项国内外基金项目。近年来在国际高水平期刊和会议（如 IEEE TKDE、ACM TOIS、SIGIR、KDD、WWW 等）发表论文20余篇，并担任 IEEE TKDE、ACM TOIS、TMM、TNNLS、KDD、AAAI 等期刊或会议的审稿人。担任中国中文信息学会社会媒体处理专业委员会委员。作为骨干成员，参与澳大利亚 INTERACT Technology 公司的医疗健康资讯推荐工作，以及专知平台（www.zhuanzhi.ai）的推荐算法研究及系统开发工作。曾凭《在线教育视频智能分析与推荐系统》获第十四届“春晖杯”中国留学人员创新创业大赛奖。与张以文教授共同指导的安徽大学 DISCO.AHU 团队在 WWW 2025 多模态信息检索挑战赛中获多模态点击率预测赛道全球第二名。",
  ],
  avatar: "/images/lei-sang-portrait-2fb25a2b.webp",
  researchInterests: [
    "Data Mining",
    "Recommender Systems",
    "Trustworthy AI",
    "Personalized LLM"
  ]
};

export const publications: Publication[] = [
  {
    id: "sang-pacl-cdr-2026",
    title: "PACL-CDR: Popularity-Adaptive Contrastive Learning for Cross-Domain Recommendation",
    authors: ["Lei Sang", "Wei Zhang", "Li Ni", "Yiwen Zhang*", "Xindong Wu"],
    venue: "IEEE Transactions on Knowledge and Data Engineering",
    year: 2026,
    tags: ["Recommendation", "TKDE"],
    pdfUrl: "/papers/PACL-CDR_Popularity-Adaptive_Contrastive_Learning_for_Cross-Domain_Recommendation.pdf",
    officialUrl: "https://doi.org/10.1109/TKDE.2026.3740311",
    codeUrl: "https://github.com/Alpacanm/PACL-CDR",
    highlight: {
      order: 1,
      topic: "Popularity bias in cross-domain recommendation",
      venue: "IEEE TKDE",
      figure: "/images/research/pacl-cdr.webp",
      width: 1708,
      height: 808,
      figureAlt: "PACL-CDR aligns popular and long-tail item representations and shares user intent prototypes across domains.",
      points: [
        "PACL-CDR aligns representations of popular and rarely selected items. Shared intent prototypes let it transfer preferences even for users who appear in only one domain.",
        "Across four Amazon domain pairs, PACL-CDR achieved the highest mean score in 15 of 16 comparisons using HR@10 and NDCG@10.",
      ],
    },
  },
  {
    id: "lu-bgaflow-2026",
    title: "Bézier-Guided Adaptive Flow for Cross-domain Sequential Recommendation",
    authors: ["Ziang Lu", "Yu Zhang", "Xinzhe Jiang", "Lei Sang", "Yiwen Zhang*"],
    venue: "arXiv preprint",
    year: 2026,
    tags: ["Recommendation", "NLP"],
    pdfUrl: "/papers/Bezier-Guided_Adaptive_Flow_for_Cross-domain_Sequential_Recommendation.pdf",
    officialUrl: "https://arxiv.org/abs/2610.30825",
  },
    {
    id: "lu-clues-to-generation-2026",
    title: "From Clues to Generation: Language-Guided Conditional Diffusion for Cross-Domain Recommendation",
    authors: ["Ziang Lu", "Lei Sang", "Lin Mu", "Yiwen Zhang"],
    venue: "Proceedings of the International ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR)",
    year: 2026,
    tags: ["Recommendation", "NLP"],
    pdfUrl: "/papers/From_Clues_to_Generation_Language-Guided_Conditional_Diffusion_for_Cross-Domain_Recommendation.pdf",
    officialUrl: "https://arxiv.org/abs/2604.05365",
  },

  {
    id: "sang-hdcl-2026",
    title: "Heterogeneous Debiasing Contrastive Learning for Graph Recommendation",
    authors: ["Lei Sang", "Jiahao Cheng", "Lin Mu", "Yiwen Zhang", "Xindong Wu"],
    venue: "IEEE Transactions on Systems, Man, and Cybernetics: Systems",
    year: 2026,
    tags: ["Recommendation", "Graph Learning"],
    pdfUrl: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11577188",
    officialUrl: "https://ieeexplore.ieee.org/document/11577188",
  },

  {
    id: "sang-ibnet-2026",
    title: "Optimizing Feature Interaction via Information Bottleneck for CTR Prediction",
    authors: ["Lei Sang", "Hanwei Li", "Honghao Li", "Yiwen Zhang", "Xindong Wu"],
    venue: "IEEE Transactions on Computational Social Systems",
    year: 2026,
    tags: ["CTR Prediction"],
    pdfUrl: "/papers/Optimizing_Feature_Interaction_via_Information_Bottleneck_for_CTR_Prediction.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/11303955/",
  },

  {
    id: "li-fcn-2026",
    title: "FCN: Fusing Exponential and Linear Cross Network for Click-Through Rate Prediction",
    authors: ["Honghao Li", "Yiwen Zhang", "Yi Zhang", "Hanwei Li", "Lei Sang", "Jieming Zhu"],
    venue: "ACM SIGKDD International Conference on Knowledge Discovery and Data Mining (KDD)",
    year: 2026,
    tags: ["CTR Prediction", "KDD"],
    pdfUrl: "/papers/FCN_Fusing_Exponential_and_Linear_Cross_Network_for_Click-Through_Rate_Predictio.pdf",
    officialUrl: "https://arxiv.org/abs/2407.13349",
  },

  {
    id: "jiang-cafu-2026",
    title: "CAFU: Constrained Alignment and Filtered Uniformity for Denoising Recommendation",
    authors: ["Xinzhe Jiang", "Lei Sang", "Yi Zhang", "Kaibin Wang", "Yiwen Zhang"],
    venue: "AAAI Conference on Artificial Intelligence (AAAI)",
    year: 2026,
    tags: ["Recommendation", "AAAI"],
  
    pdfUrl: "/papers/CAFU_Constrained_Alignment_and_Filtered_Uniformity_for_Denoising_Recommendation.pdf",
    officialUrl: "https://arxiv.org/abs/2509.25275",
  },
  {
    id: "fang-revisiting-2026",
    title: "Revisiting Contrastive Learning in Collaborative Filtering via Parallel Graph Filters",
    authors: ["Kai Fang", "Yu Zhang", "Kaibin Wang", "Lei Sang", "Yiwen Zhang"],
    venue: "AAAI Conference on Artificial Intelligence (AAAI)",
    year: 2026,
    tags: ["Recommendation", "Graph Learning", "AAAI"],
  
    pdfUrl: "/papers/Revisiting_Contrastive_Learning_in_Collaborative_Filtering_via_Parallel_Graph_Filters.pdf",
    officialUrl: "https://arxiv.org/abs/2504.04443",
  },

  {
    id: "zhou-unsupervised-2026",
    title: "Unsupervised heterogeneous group streaming feature selection",
    authors: ["Peng Zhou", "Qianzhen Chen", "Lei Sang*", "Shu Zhao", "Xindong Wu"],
    venue: "Pattern Recognition",
    year: 2026,
  
    pdfUrl: "/papers/Unsupervised_Heterogeneous_Group_Streaming_Feature_Selection.pdf",
    officialUrl: "https://www.sciencedirect.com/science/article/abs/pii/S0031320325009410",
  },
  {
    id: "sang-heterogeneous-2026",
    title: "Heterogeneous Adaptive Preference Learning for Recommendation",
    authors: ["Lei Sang", "Weichen Fei", "Yi Zhang", "Yuee Huang", "Yiwen Zhang"],
    venue: "ACM Transactions on Recommender Systems",
    year: 2026,
    tags: ["Recommendation"],
  
    pdfUrl: "/papers/Heterogeneous_Adaptive_Preference_Learning_for_Recommendation.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3656480",
  },
  {
    id: "mu-graphlora-2026",
    title: "GraphLoRA: Structure-Aware Low-Rank Adaptation for Large Language Model Recommendation",
    authors: ["Lin Mu", "Guoji Wang", "Li Ni", "Lei Sang", "Zhize Wu", "Peiquan Jin", "Yiwen Zhang"],
    venue: "Findings of the Association for Computational Linguistics: ACL 2026",
    year: 2026,
    tags: ["Recommendation", "NLP"],
    pdfUrl: "https://aclanthology.org/2026.findings-acl.645.pdf",
    officialUrl: "https://aclanthology.org/2026.findings-acl.645/",
  },
  {
    id: "mu-talklora-2026",
    title: "TalkLoRA: Communication-Aware Mixture of Low-Rank Adaptation for Large Language Models",
    authors: ["Lin Mu", "Haiyang Wang", "Li Ni", "Lei Sang", "Zhize Wu", "Peiquan Jin", "Yiwen Zhang"],
    venue: "Annual Meeting of the Association for Computational Linguistics (ACL)",
    year: 2026,
    tags: ["NLP"],
    pdfUrl: "/papers/TalkLoRA_Communication-Aware_Mixture_of_Low-Rank_Adaptation_for_Large_Language_Models.pdf",
    officialUrl: "https://aclanthology.org/2026.acl-long.840/",
  },
  {
    id: "mu-robustness-2026",
    title: "Robustness of Prompting: Enhancing Robustness of Large Language Models Against Prompt Attacks",
    authors: ["Lin Mu", "Guowei Chu", "Li Ni", "Lei Sang", "Zhize Wu", "Peiquan Jin", "Yiwen Zhang"],
    venue: "IEEE Transactions on Artificial Intelligence",
    year: 2026,
    tags: ["Security/Robustness", "NLP"],
    pdfUrl: "/papers/Robustness_of_Prompting_Enhancing_Robustness_of_Large_Language_Models_Against_Pr.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/11535755",
  },
  {
    id: "sang-intent-guided-2025",
    title: "Intent-Guided Heterogeneous Graph Contrastive Learning for Recommendation",
    authors: ["Lei Sang", "Yu Wang", "Yi Zhang", "Yiwen Zhang*", "Xindong Wu"],
    venue: "IEEE Transactions on Knowledge and Data Engineering",
    year: 2025,
    tags: ["Recommendation", "Graph Learning", "TKDE"],
  
    pdfUrl: "/papers/Intent-Guided_Heterogeneous_Graph_Contrastive_Learning_for_Recommendation.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/10857594/",
    codeUrl: "https://github.com/wangyu0627/IHGCL",
    highlight: {
      order: 5,
      topic: "Intent modeling on heterogeneous graphs",
      venue: "IEEE TKDE",
      figure: "/images/research/intent-graph.webp",
      width: 1742,
      height: 557,
      figureAlt: "IHGCL extracts meta-path subgraphs, contrasts intent and interaction representations, and filters noise with a bottlenecked autoencoder.",
      points: [
        "IHGCL uses typed paths in a heterogeneous graph to distinguish the reasons behind user–item interactions. It contrasts intents with one another and with observed interactions, while a masked autoencoder filters out noise.",
        "Across six datasets, IHGCL improved Recall@20 by 1.47% to 3.47% relative to the strongest baseline on each dataset.",
      ],
    },
  },
  {
    id: "sang-adagin:-2025",
    title: "AdaGIN: Adaptive Graph Interaction Network for Click-Through Rate Prediction",
    authors: ["Lei Sang", "Honghao Li", "Yiwen Zhang*", "Yi Zhang", "Yun Yang"],
    venue: "ACM Transactions on Information Systems",
    year: 2025,
    tags: ["Graph Learning", "TOIS", "CTR Prediction"],
  
    pdfUrl: "/papers/AdaGIN_Adaptive_Graph_Interaction_Network_for_Click-Through_Rate_Prediction.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3681785",
    codeUrl: "https://github.com/salmon1802/AdaGIN",
    highlight: {
      order: 3,
      topic: "Feature interactions for click-through rate prediction",
      venue: "ACM TOIS",
      figure: "/images/research/adagin.webp",
      width: 1815,
      height: 573,
      figureAlt: "AdaGIN selects and weights feature interactions on a graph and combines representations from several semantic spaces.",
      points: [
        "AdaGIN learns which feature fields to connect at each interaction order and how much weight to give each connection. It combines the resulting signals across multiple semantic spaces to predict clicks.",
        "AdaGIN achieved the highest AUC and lowest log loss among the models evaluated on Avazu, Criteo, Frappe, and MovieLens-1M. On MovieLens-1M, its AUC was 0.906346.",
      ],
    },
  },
   {
    id: "li-revisiting-2025",
    title: "Revisiting Feature Interactions from the Perspective of Quadratic Neural Networks for Click-through Rate Prediction",
    authors: ["Honghao Li", "Yiwen Zhang", "Yi Zhang", "Lei Sang", "Jieming Zhu"],
    venue: "Proceedings of the ACM SIGKDD International Conference on Knowledge Discovery and Data Mining (KDD)",
    year: 2025,
    tags: ["KDD", "CTR Prediction"],
  
    pdfUrl: "/papers/Revisiting_Feature_Interactions_from_the_Perspective_of_Quadratic_Neural_Networks_for_Click-Through_Rate_Prediction.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3711896.3737106",
  },
  {
    id: "wang-intent-2025",
    title: "Intent Representation Learning with Large Language Model for Recommendation",
    authors: ["Yu Wang", "Lei Sang*", "Yi Zhang", "Yiwen Zhang"],
    venue: "Proceedings of the International ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR)",
    year: 2025,
    tags: ["Recommendation", "NLP", "SIGIR"],
  
    pdfUrl: "/papers/Intent_Representation_Learning_with_Large_Language_Model_for_Recommendation.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3726302.3730011",
    codeUrl: "https://github.com/wangyu0627/IRLLRec",
    highlight: {
      order: 2,
      topic: "Learning intent from language and interactions",
      venue: "ACM SIGIR",
      figure: "/images/research/intent-llm.webp",
      width: 1698,
      height: 512,
      figureAlt: "IRLLRec aligns intent inferred from text by a language model with intent learned from the user–item graph.",
      points: [
        "IRLLRec uses a language model to infer user and item intents from reviews and item descriptions. It aligns these textual representations with intents learned from the interaction graph.",
        "The authors tested five recommender backbones on Amazon Books, Yelp, and Amazon Movies. On Amazon Movies with LightGCN, IRLLRec reached 0.1032 NDCG@20, compared with 0.0921 for RLMRec-Gen.",
      ],
    },
  },
  {
    id: "zhang-unveiling-2025",
    title: "Unveiling Contrastive Learning's Capability of Neighborhood Aggregation for Collaborative Filtering",
    authors: ["Yu Zhang", "Yiwen Zhang", "Yi Zhang", "Lei Sang", "Yun Yang"],
    venue: "Proceedings of the International ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR)",
    year: 2025,
    tags: ["Recommendation", "SIGIR"],
  
    pdfUrl: "/papers/Unveiling_Contrastive_Learnings_Capability_of_Neighborhood_Aggregation_for_Collaborative_Filtering.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3726302.3730111",
  },
  {
    id: "li-cetn:-2025",
    title: "CETN: Contrast-enhanced Through Network for Click-Through Rate Prediction",
    authors: ["Honghao Li", "Lei Sang", "Yi Zhang", "Xuyun Zhang", "Yiwen Zhang"],
    venue: "ACM Transactions on Information Systems",
    year: 2025,
    tags: ["TOIS", "CTR Prediction"],
    pdfUrl: "/papers/CETN_Contrast-Enhanced_Through_Network_for_Click-Through_Rate_Prediction.pdf",
    officialUrl: "https://arxiv.org/abs/2312.09715",
  },
  {
    id: "zhang-simplify-2025",
    title: "Simplify to the Limit! Embedding-Less Graph Collaborative Filtering for Recommender Systems",
    authors: ["Yi Zhang", "Yiwen Zhang", "Lei Sang", "Victor S. Sheng"],
    venue: "ACM Transactions on Information Systems",
    year: 2025,
    tags: ["Recommendation", "Graph Learning", "TOIS"],
  
    pdfUrl: "/papers/Simplify_to_the_Limit_Embedding-Less_Graph_Collaborative_Filtering_for_Recommender_Systems.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3701230",
  },
  {
    id: "sang-denoising-2025",
    title: "Denoising Heterogeneous Graph Pre-training Framework for Recommendation",
    authors: ["Lei Sang", "Yu Wang", "Yiwen Zhang", "Xindong Wu"],
    venue: "ACM Transactions on Information Systems",
    year: 2025,
    tags: ["Recommendation", "Graph Learning", "TOIS"],
  
    pdfUrl: "/papers/Denoising_Heterogeneous_Graph_Pre-training_Framework_for_Recommendation.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3706632",
  },
  {
    id: "sang-bottlenecked-2025",
    title: "Bottlenecked Heterogeneous Graph Contrastive Learning for Robust Recommendation",
    authors: ["Lei Sang", "Maohao Huang", "Yu Wang", "Yiwen Zhang*", "Xindong Wu"],
    venue: "ACM Transactions on Information Systems",
    year: 2025,
    tags: ["Security/Robustness", "Recommendation", "Graph Learning", "TOIS"],
  
    pdfUrl: "/papers/Bottlenecked_Heterogeneous_Graph_Contrastive_Learning_for_Robust_Recommendation.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3750725",
    codeUrl: "https://github.com/DuellingSword/BHGCL",
    highlight: {
      order: 4,
      topic: "Robust recommendation on noisy heterogeneous graphs",
      venue: "ACM TOIS",
      figure: "/images/research/bhgcl.webp",
      width: 1779,
      height: 765,
      figureAlt: "BHGCL aligns representations from user–item interactions and typed graph paths, then learns which nodes and edges to prune.",
      points: [
        "BHGCL learns user intents from interactions and aligns them with patterns from typed paths in a heterogeneous graph. An information bottleneck learns which nodes and edges to prune to limit the spread of noise.",
        "On Yelp with 30% random noise, BHGCL achieved 0.0526 NDCG@10, compared with 0.0393 for the same model without the information bottleneck.",
      ],
    },
  },
  {
    id: "sang-masked-2025",
    title: "Masked Heterogeneous Graph Attention Network for robust recommendation",
    authors: ["Lei Sang", "Xingwang Li", "Yu Wang", "Yi Zhang", "Shun Lian", "Yiwen Zhang"],
    venue: "Applied Soft Computing",
    year: 2025,
    tags: ["Security/Robustness", "Recommendation", "Graph Learning"],
  
    pdfUrl: "/papers/Masked_Heterogeneous_Graph_Attention_Network_for_Robust_Recommendation.pdf",
    officialUrl: "https://www.sciencedirect.com/science/article/pii/S156849462500907X",
  },
  {
    id: "sang-towards-2025",
    title: "Towards similar alignment and unique uniformity in collaborative filtering",
    authors: ["Lei Sang", "Yu Zhang", "Yi Zhang", "Honghao Li", "Yiwen Zhang"],
    venue: "Expert Systems with Applications",
    year: 2025,
    tags: ["Recommendation"],
  
    pdfUrl: "/papers/Towards_Similar_Alignment_and_Unique_Uniformity_in_Collaborative_Filtering.pdf",
    officialUrl: "https://www.sciencedirect.com/science/article/pii/S0957417424022139",
  },
  {
    id: "sang-bi-directional-2025",
    title: "Bi-Directional Transfer Graph Contrastive Learning for Social Recommendation",
    authors: ["Lei Sang", "Mingyuan Liu", "Yi Zhang", "Yuee Huang", "Yiwen Zhang"],
    venue: "IEEE Transactions on Big Data",
    year: 2025,
    tags: ["Recommendation", "Graph Learning"],
  
    pdfUrl: "/papers/Bi-Directional_Transfer_Graph_Contrastive_Learning_for_Social_Recommendation.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/10496254/",
  },
  {
    id: "wang-generative-contrastive-2025",
    title: "Generative-Contrastive Heterogeneous Graph Neural Network",
    authors: ["Yu Wang", "Lei Sang*", "Yi Zhang", "Yiwen Zhang*", "Xindong Wu"],
    venue: "IEEE Transactions on Big Data",
    year: 2025,
    tags: ["Graph Learning"],
  
    pdfUrl: "/papers/Generative-Contrastive_Heterogeneous_Graph_Neural_Network.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/11003807/",
  },
  {
    id: "jiang-revisiting-2025",
    title: "Revisiting Alignment and Uniformity for Recommendation via Discrimination and Reliable Assessment",
    authors: ["Xinzhe Jiang", "Lei Sang", "Shun Lian", "Yi Zhang", "Yiwen Zhang"],
    venue: "IEEE Transactions on Consumer Electronics",
    year: 2025,
    tags: ["Recommendation"],
  
    pdfUrl: "/papers/Revisiting_Alignment_and_Uniformity_for_Recommendation_via_Discrimination_and_Reliable_Assessment.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/10833758/",
  },
  {
    id: "sang-simple-2025",
    title: "Simple Yet Effective Heterogeneous Graph Contrastive Learning for Recommendation",
    authors: ["Lei Sang", "Haiyan Zhang", "Yu Wang", "Yiwen Zhang"],
    venue: "IEEE Transactions on Consumer Electronics",
    year: 2025,
    tags: ["Recommendation", "Graph Learning"],
  
    pdfUrl: "/papers/Simple_Yet_Effective_Heterogeneous_Graph_Contrastive_Learning_for_Recommendation.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/11005410/",
  },
  {
    id: "chen-dual-domain-2025",
    title: "Dual-Domain Collaborative Denoising for Social Recommendation",
    authors: ["Wenjie Chen", "Yi Zhang", "Honghao Li", "Lei Sang", "Yiwen Zhang"],
    venue: "IEEE Transactions on Computational Social Systems",
    year: 2025,
    tags: ["Recommendation"],
  
    pdfUrl: "/papers/Dual-Domain_Collaborative_Denoising_for_Social_Recommendation.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/10856264/",
  },
  
  {
    id: "li-quadratic-2025",
    title: "Quadratic Interest Network for Multimodal Click-Through Rate Prediction",
    authors: ["Honghao Li", "Hanwei Li", "Jing Zhang", "Yi Zhang", "Ziniu Yu", "Lei Sang", "Yiwen Zhang"],
    venue: "arXiv preprint",
    year: 2025,
    tags: ["CTR Prediction"],
    pdfUrl: "/papers/Quadratic_Interest_Network_for_Multimodal_Click-Through_Rate_Prediction.pdf",
    officialUrl: "https://arxiv.org/abs/2504.17699",
  },
    {
    id: "liu-qos-prediction-2025",
    title: "Quality of Service Prediction via Large Language Models",
    authors: ["Huiying Liu", "Zekun Zhang", "Lei Sang", "Qilin Wu", "Yiwen Zhang"],
    venue: "IEEE International Conference on Web Services (ICWS)",
    year: 2025,
    tags: ["Service Recommendation"],
    pdfUrl: "/papers/Quality_of_Service_Prediction_via_Large_Language_Models.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/11169703",
  },
  {
    id: "sang-graph-structure-2025",
    title: "Graph Structure Learning for Robust Recommendation",
    authors: ["Lei Sang", "Hang Yuan", "Yuee Huang", "Yiwen Zhang"],
    venue: "Tsinghua Science and Technology",
    year: 2025,
    tags: ["Recommendation", "Graph Learning"],
    pdfUrl: "/papers/Graph_Structure_Learning_for_Robust_Recommendation.pdf",
    officialUrl: "https://www.sciopen.com/article/10.26599/TST.2024.9010048",
  },
  {
    id: "sang-heterogeneous-neighborhood-2025",
    title: "Heterogeneous Neighborhood-Enhanced Graph Contrastive Learning for Recommendation",
    authors: ["Lei Sang", "Maohao Huang", "Yiwen Zhang"],
    venue: "IEEE Transactions on Computational Social Systems",
    year: 2025,
    tags: ["Recommendation", "Graph Learning"],
    pdfUrl: "/papers/Heterogeneous_Neighborhood-Enhanced_Graph_Contrastive_Learning_for_Recommendation.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/11120860/",
  },
  {
    id: "sang-multi-view-2024",
    title: "Multi-view denoising contrastive learning for bundle recommendation",
    authors: ["Lei Sang", "Yang Hu", "Yi Zhang", "Yiwen Zhang"],
    venue: "Applied Intelligence",
    year: 2024,
    tags: ["Recommendation"],
  
    pdfUrl: "/papers/Multi-View_Denoising_Contrastive_Learning_for_Bundle_Recommendation.pdf",
    officialUrl: "https://link.springer.com/article/10.1007/s10489-024-05825-z",
  },
  {
    id: "wang-privacy-preserving-2024",
    title: "A privacy-preserving framework with multi-modal data for cross-domain recommendation",
    authors: ["Li Wang", "Lei Sang", "Quangui Zhang", "Qiang Wu", "Min Xu"],
    venue: "Knowledge-Based Systems",
    year: 2024,
    tags: ["Recommendation"],
  
    pdfUrl: "/papers/A_Privacy-Preserving_Framework_with_Multi-Modal_Data_for_Cross-Domain_Recommendation.pdf",
    officialUrl: "https://www.sciencedirect.com/science/article/pii/S0950705124011638",
  },
  {
    id: "li-simcen:-2024",
    title: "SimCEN: Simple Contrast-enhanced Network for CTR Prediction",
    authors: ["Honghao Li", "Lei Sang", "Yi Zhang", "Yiwen Zhang"],
    venue: "Proceedings of the ACM International Conference on Multimedia (ACM MM)",
    year: 2024,
    tags: ["CTR Prediction"],
  
    pdfUrl: "/papers/SimCEN_Simple_Contrast-Enhanced_Network_for_CTR_Prediction.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3664647.3681203",
  },
  {
    id: "zhang-exploring-2024",
    title: "Exploring the Individuality and Collectivity of Intents behind Interactions for Graph Collaborative Filtering",
    authors: ["Yi Zhang", "Lei Sang", "Yiwen Zhang"],
    venue: "Proceedings of the International ACM SIGIR Conference on Research and Development in Information Retrieval (SIGIR)",
    year: 2024,
    tags: ["Recommendation", "Graph Learning", "SIGIR"],
  
    pdfUrl: "/papers/Exploring_the_Individuality_and_Collectivity_of_Intents_behind_Interactions_for_Graph_Collaborative_Filtering.pdf",
    officialUrl: "https://dl.acm.org/doi/10.1145/3626772.3657738",
  },
  {
    id: "wang-federated-2024",
    title: "Federated Prototype-based Contrastive Learning for Privacy-Preserving Cross-domain Recommendation",
    authors: ["Li Wang", "Quangui Zhang", "Lei Sang", "Qiang Wu", "Min Xu"],
    venue: "arXiv preprint",
    year: 2024,
    tags: ["Recommendation"],
    pdfUrl: "/papers/Federated_Prototype-based_Contrastive_Learning_for_Privacy-Preserving_Cross-doma.pdf",
    officialUrl: "https://arxiv.org/abs/2409.03294",
  },
  {
    id: "li-ensemble-2024",
    title: "Ensemble Learning via Knowledge Transfer for CTR Prediction",
    authors: ["Honghao Li", "Yiwen Zhang", "Yi Zhang", "Lei Sang"],
    venue: "arXiv preprint",
    year: 2024,
    tags: ["CTR Prediction"],
    pdfUrl: "/papers/Ensemble_Learning_via_Knowledge_Transfer_for_CTR_Prediction.pdf",
    officialUrl: "https://arxiv.org/abs/2411.16122",
  },
  {
    id: "sang-adversarial-2023",
    title: "Adversarial Heterogeneous Graph Neural Network for Robust Recommendation",
    authors: ["Lei Sang", "Min Xu", "Shengsheng Qian", "Xindong Wu"],
    venue: "IEEE Transactions on Computational Social Systems",
    year: 2023,
    tags: ["Security/Robustness", "Recommendation", "Graph Learning"],
  
    pdfUrl: "/papers/Adversarial_Heterogeneous_Graph_Neural_Network_for_Robust_Recommendation.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/10124876/",
  },
  {
    id: "sang-knowledge-2021",
    title: "Knowledge graph enhanced neural collaborative recommendation",
    authors: ["Lei Sang", "Min Xu", "Shengsheng Qian", "Xindong Wu"],
    venue: "Expert Systems with Applications",
    year: 2021,
    tags: ["Recommendation", "Graph Learning"],
  
    pdfUrl: "/papers/Knowledge_Graph_Enhanced_Neural_Collaborative_Recommendation.pdf",
    officialUrl: "https://www.sciencedirect.com/science/article/pii/S0957417420307685",
  },
  {
    id: "sang-knowledge-2021",
    title: "Knowledge Graph enhanced Neural Collaborative Filtering with Residual Recurrent Network",
    authors: ["Lei Sang", "Min Xu", "Shengsheng Qian", "Xindong Wu"],
    venue: "Neurocomputing",
    year: 2021,
    tags: ["Recommendation", "Graph Learning"],
  
    pdfUrl: "/papers/Knowledge_Graph_Enhanced_Neural_Collaborative_Filtering_with_Residual_Recurrent_Network.pdf",
    officialUrl: "https://www.sciencedirect.com/science/article/pii/S0925231221004276",
  },
  {
    id: "wu-noise-2021",
    title: "Noise Augmented Double-Stream Graph Convolutional Networks for Image Captioning",
    authors: ["Lingxiang Wu", "Min Xu", "Lei Sang", "Ting Yao", "Tao Mei"],
    venue: "IEEE Transactions on Circuits and Systems for Video Technology",
    year: 2021,
    tags: ["Graph Learning"],
  
    pdfUrl: "/papers/Noise_Augmented_Double-Stream_Graph_Convolutional_Networks_for_Image_Captioning.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/9252928/",
  },
  {
    id: "sang-context-dependent-2021",
    title: "Context-Dependent Propagating-Based Video Recommendation in Multimodal Heterogeneous Information Networks",
    authors: ["Lei Sang", "Min Xu*", "Shengsheng Qian", "Matt Martin", "Peter Li", "Xindong Wu"],
    venue: "IEEE Transactions on Multimedia",
    year: 2021,
    tags: ["Recommendation", "NLP"],
  
    pdfUrl: "/papers/Context-Dependent_Propagating-Based_Video_Recommendation_in_Multimodal_Heterogeneous_Information_Networks.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/9136871/",
    highlight: {
      order: 6,
      topic: "Multimodal video recommendation",
      venue: "IEEE TMM",
      figure: "/images/research/video-propagation.webp",
      width: 1800,
      height: 977,
      figureAlt: "CDPRec connects videos through typed graph walks, propagates visual and textual features, and models each user’s viewing sequence.",
      points: [
        "CDPRec connects videos through shared viewers, social ties, tags, and categories. It propagates visual and textual features along these connections and uses a recurrent network to model a user’s viewing history.",
        "On the YouTube dataset used in the paper, CDPRec reached an AUC of 0.8615. HERec, the strongest external baseline in that comparison, reached 0.8174.",
      ],
    },
  },
  {
    id: "sang-multi-modal-2019",
    title: "Multi-modal multi-view Bayesian semantic embedding for community question answering",
    authors: ["Lei Sang", "Min Xu", "Shengsheng Qian", "Xindong Wu"],
    venue: "Neurocomputing",
    year: 2019,
  
    pdfUrl: "/papers/Multi-Modal_Multi-View_Bayesian_Semantic_Embedding_for_Community_Question_Answering.pdf",
    officialUrl: "https://www.sciencedirect.com/science/article/pii/S0925231218315297",
  },
  {
    id: "sang-aaane:-2019",
    title: "AAANE: Attention-Based Adversarial Autoencoder for Multi-scale Network Embedding",
    authors: ["Lei Sang", "Min Xu", "Shengsheng Qian", "Xindong Wu"],
    venue: "PAKDD 2019",
    year: 2019,

  
    pdfUrl: "/papers/AAANE_Attention-Based_Adversarial_Autoencoder_for_Multi-scale_Network_Embedding.pdf",
    officialUrl: "https://link.springer.com/chapter/10.1007/978-3-030-16142-2_1",
  },

  {
    id: "sang-wefest:-2016",
    title: "WEFEST: Word Embedding Feature Extension for Short Text Classification",
    authors: ["Lei Sang", "Fei Xie", "Xiaojian Liu", "Xindong Wu"],
    venue: "ICDM Workshops",
    year: 2016,
    tags: ["NLP"],
  
    pdfUrl: "/papers/WEFEST_Word_Embedding_Feature_Extension_for_Short_Text_Classification.pdf",
    officialUrl: "https://ieeexplore.ieee.org/document/7836732/",
  },

];
