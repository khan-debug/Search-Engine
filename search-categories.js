// ============================================
// SEARCH CATEGORIES CONFIGURATION
// Centralized category definitions for maintainability
// ============================================

/**
 * CATEGORY QUERY MAPPINGS
 * Advanced Google operators for focused results
 * Carefully crafted to be precise but not overly restrictive
 */
export const CATEGORY_QUERIES = {
    // === UNIVERSAL SEARCHES ===
    'general': '',
    'search-any': '',

    // === DOCUMENTS ===
    // Broad document search - all common file types, no restrictive operators
    'documents': 'filetype:pdf OR filetype:doc OR filetype:docx OR filetype:xls OR filetype:xlsx OR filetype:ppt OR filetype:pptx OR filetype:txt OR filetype:md OR filetype:rtf OR filetype:odt OR filetype:ods OR filetype:odp',
    // Specific file types - just the filetype operator, let Google rank relevance
    'pdf-documents': 'filetype:pdf',
    'word-documents': 'filetype:doc OR filetype:docx',
    'excel-documents': 'filetype:xls OR filetype:xlsx OR filetype:csv',
    'ppt-documents': 'filetype:ppt OR filetype:pptx',
    'text-documents': 'filetype:txt OR filetype:md OR filetype:rtf OR filetype:log OR filetype:ini OR filetype:cfg OR filetype:conf OR filetype:yaml OR filetype:yml OR filetype:json OR filetype:xml OR filetype:csv',

    // === SOFTWARE & SYSTEMS ===
    // Software downloads - focus on download pages, avoid marketing fluff
    'software': '(intitle:download OR inurl:download OR inurl:get) software',
    // OS ISOs - target actual download/install pages
    'os': '(intitle:ISO OR inurl:iso OR intitle:install OR intitle:download) (operating system OR OS OR linux OR windows OR macOS)',
    // Programming - focus on docs, references, official sources
    'programming-languages': '(intitle:documentation OR intitle:reference OR intitle:guide OR inurl:docs OR inurl:reference) (programming OR language OR syntax)',

    // === STREAMING AGGREGATORS (from FMHY) ===
    'streaming-sites': '(site:themoviedb.org OR site:justwatch.com OR site:reelgood.com OR site:letterboxd.com OR site:watchworthy.com OR site:fmovies.to OR site:123movies.to OR site:putlocker.is OR site:soap2day.to OR site:solarmovie.pe OR site:yesmovies.ag OR site:gomovies.sx OR site:lookmovie.ag OR site:azmovies.net OR site:movie4k.to OR site:popcornflix.com OR site:crackle.com OR site:tubitv.com OR site:pluto.tv OR site:vudu.com OR site:kanopy.com OR site:hoopladigital.com) (watch OR stream OR movie OR film OR series OR tv)',
    'free-streaming': '(site:fmovies.to OR site:123movies.to OR site:putlocker.is OR site:soap2day.to OR site:solarmovie.pe OR site:yesmovies.ag OR site:gomovies.sx OR site:lookmovie.ag OR site:azmovies.net OR site:movie4k.to OR site:sflix.to OR site:bflix.gg OR site:flixhq.to OR site:himovies.to OR site:moviesjoy.to OR site:watchseries.pe OR site:seriesonline.gg OR site:watchserieshd.ru) (movie OR series OR tv OR episode OR watch)',
    'legal-streaming': '(site:netflix.com OR site:hulu.com OR site:disneyplus.com OR site:hbomax.com OR site:paramountplus.com OR site:peacocktv.com OR site:appletv.com OR site:primevideo.com OR site:crunchyroll.com OR site:funimation.com OR site:retrocrush.tv OR site:vrv.co OR site:tubitv.com OR site:pluto.tv OR site:roku.com OR site:vudu.com OR site:kanopy.com OR site:hoopladigital.com) (watch OR stream OR movie OR series)',

    // === LIGHT NOVELS / WEB NOVELS ===
    'light-novels': '(site:wotaku.moe OR site:everything.moe OR site:the-index.moe OR site:novelcool.com OR site:wuxiaclick.com OR site:novelfire.net OR site:novelphoenix.com OR site:lnori.com OR site:wuxiabox.com OR site:cyrisia.com OR site:wuxiaspot.com OR site:rechapters.com OR site:wtr-lab.com OR site:translatedlightnovels.com OR site:jnovels.com OR site:mp4directs.com OR site:lightnovelworld.com OR site:wuxiaworld.com OR site:wuxiadreams.com OR site:asianhobbyist.com OR site:oceanofepub.com OR site:lightnovelarchive.com OR site:novelyra.com OR site:freewbnovel.com OR site:webnovel.com OR site:royalroad.com OR site:scribblehub.com OR site:novels.pl OR site:baka-tsuki.org) (read OR download OR light novel OR web novel OR wuxia OR xianxia)',
    'novel-downloaders': '(site:github.com OR site:gitlab.com) (lightnovel-crawler OR novel-downloader OR anime-dl OR lnmtl OR omnitool OR webtoepub) (light novel OR web novel OR epub)',

    // === GAMES ===
    // General games - focus on actual game content, exclude video platforms
    'games': '(game OR gaming) (download OR play OR review OR guide OR walkthrough OR wiki) -site:youtube.com -site:twitch.tv -site:youtu.be',
    // Downloadable games - focus on PC game download sites
    'downloadable-games': '(game OR gaming) (download OR repack OR "fitgirl" OR "dodi" OR "elamigos" OR "skidrow" OR "codex" OR "crack" OR "torrent") -site:youtube.com -site:twitch.tv -site:youtu.be -site:store.steampowered.com -site:epicgames.com -site:gog.com',

    // === PAYWALL EXCLUSION OPERATORS ===
    // Common paywall sites to exclude when "No Paywall" toggle is enabled
    // These are appended to queries when the toggle is active
    // Format: -site:domain.com for each known paywall site
    // Note: Some sites mention "free" but have paywalls - we exclude known problematic ones
    '_paywall_exclude_general': '-site:nytimes.com -site:wsj.com -site:ft.com -site:economist.com -site:bloomberg.com -site:reuters.com -site:apnews.com -site:theguardian.com -site:washingtonpost.com -site:latimes.com -site:chicagotribune.com -site:bostonglobe.com -site:sfgate.com -site:seattletimes.com -site:denverpost.com -site:mercurynews.com -site:ocregister.com -site:dallasnews.com -site:houstonchronicle.com -site:ajc.com -site:miamiherald.com -site:startribune.com -site:jsonline.com -site:cincinnati.com -site:dispatch.com -site:indystar.com -site:freep.com -site:tennessean.com -site:courier-journal.com -site:kansascity.com -site:omaha.com -site:desmoinesregister.com -site:argusleader.com -site:greatfallstribune.com -site:helenair.com -site:billingsgazette.com -site:missoulian.com -site:bozemandailychronicle.com -site:magicvalley.com -site:times-news.com -site:postregister.com -site:idahostatesman.com -site:govtrack.us -site:congress.gov -site:govinfo.gov -site:federalregister.gov',
    '_paywall_exclude_movies': '-site:netflix.com -site:hulu.com -site:disneyplus.com -site:hbomax.com -site:paramountplus.com -site:peacocktv.com -site:appletv.com -site:primevideo.com -site:crunchyroll.com -site:funimation.com -site:retrocrush.tv -site:vrv.co -site:vudu.com -site:moviesanywhere.com -site:fandango.com -site:amazon.com -site:google.com/play -site:play.google.com -site:itunes.apple.com -site:tv.apple.com -site:microsoft.com/store -site:verizon.com -site:att.com -site:comcast.com -site:spectrum.com -site:cox.com -site:xfinity.com -site:directv.com -site:dish.com -site:sling.com -site:youtubetv.com -site:fubotv.com -site:philotv.com -site:frndlytv.com -site:vidgo.com',
    '_paywall_exclude_novels': '-site:webnovel.com -site:tapas.io -site:tappytoon.com -site:lezhin.com -site:tappytoon.com -site:radishfiction.com -site:inkitt.com -site:wattpad.com -site:kindle.com -site:amazon.com/kindle -site:kobo.com -site:nook.com -site:google.com/play/books -site:books.google.com -site:apple.com/books -site:scribd.com -site:audible.com -site:kobo.com -site:bookbub.com -site:goodreads.com -site:bookmate.com -site:24symbols.com -site:playster.com',
    '_paywall_exclude_games': '-site:store.steampowered.com -site:epicgames.com -site:gog.com -site:ubisoft.com -site:ea.com -site:origin.com -site:battle.net -site:microsoft.com/store -site:apps.microsoft.com -site:humblebundle.com -site:fanatical.com -site:greenmangaming.com -site:gamersgate.com -site:gamesplanet.com -site:indiegala.com -site:itch.io -site:gamejolt.com -site:steamunlocked.net -site:steamrip.com -site:fitgirl-repacks.site -site:dodi-repacks.site -site:elamigos.site -site:online-fix.me -site:cs.rin.ru -site:privateersclub.com',
    '_paywall_exclude_software': '-site:adobe.com -site:microsoft.com -site:apple.com -site:jetbrains.com -site:atlassian.com -site:slack.com -site:zoom.us -site:teams.microsoft.com -site:webex.com -site:gotomeeting.com -site:logmein.com -site:teamviewer.com -site:anydesk.com -site:splashtop.com -site:parallels.com -site:vmware.com -site:docker.com -site:datadog.com -site:newrelic.com -site:splunk.com -site:elastic.co -site:mongodb.com -site:redis.io -site:postgresql.org -site:mysql.com -site:oracle.com -site:salesforce.com -site:servicenow.com -site:workday.com -site:hubspot.com -site:marketo.com -site:pardot.com -site:mailchimp.com -site:constantcontact.com -site:sendgrid.com -site:twilio.com -site:stripe.com -site:braintree.com -site:squareup.com -site:paypal.com -site:authorize.net',
    '_paywall_exclude_academic': '-site:elsevier.com -site:sciencedirect.com -site:springer.com -site:link.springer.com -site:wiley.com -site:onlinelibrary.wiley.com -site:tandfonline.com -site:taylorfrancis.com -site:oxfordacademic.com -site:academic.oup.com -site:cambridge.org -site:jstor.org -site:projecteuclid.org -site:ieeexplore.ieee.org -site:dl.acm.org -site:acm.org -site:nature.com -site:science.org -site:cell.com -site:pnas.org -site:nejm.org -site:thelancet.com -site:bmj.com -site:jamanetwork.com -site:annals.org -site:circulation.org -site:diabetes.org -site:cancerres.aacrjournals.org -site:blood.org -site:ashpublications.org',
    '_paywall_exclude_news': '-site:nytimes.com -site:wsj.com -site:ft.com -site:economist.com -site:bloomberg.com -site:reuters.com -site:apnews.com -site:theguardian.com -site:washingtonpost.com -site:latimes.com -site:chicagotribune.com -site:bostonglobe.com -site:sfgate.com -site:seattletimes.com -site:denverpost.com -site:mercurynews.com -site:ocregister.com -site:dallasnews.com -site:houstonchronicle.com -site:ajc.com -site:miamiherald.com -site:startribune.com -site:jsonline.com -site:cincinnati.com -site:dispatch.com -site:indystar.com -site:freep.com -site:tennessean.com -site:courier-journal.com -site:kansascity.com -site:omaha.com -site:desmoinesregister.com -site:argusleader.com -site:greatfallstribune.com -site:helenair.com -site:billingsgazette.com -site:missoulian.com -site:bozemandailychronicle.com -site:magicvalley.com -site:times-news.com -site:postregister.com -site:idahostatesman.com',
    '_paywall_exclude_jobs': '-site:linkedin.com/jobs -site:indeed.com -site:glassdoor.com -site:monster.com -site:careerbuilder.com -site:ziprecruiter.com -site:simplyhired.com -site:dice.com -site:stackoverflow.com/jobs -site:github.com/careers -site:angel.co -site:wellfound.com -site:hired.com -site:triplebyte.com -site:lever.co -site:greenhouse.io -site:workable.com -site:bamboohr.com -site:icims.com -site:taleo.net -site:brassring.com -site:kenexa.com -site:successfactors.com -site:workday.com',
    '_paywall_exclude_realestate': '-site:zillow.com -site:redfin.com -site:realtor.com -site:trulia.com -site:homes.com -site:apartments.com -site:rent.com -site:hotpads.com -site:padmapper.com -site:zumper.com -site:craigslist.org -site:facebook.com/marketplace -site:loopnet.com -site:coStar.com -site:crexi.com -site:properly.com -site:mynd.co -site:roofstock.com',
    '_paywall_exclude_finance': '-site:bloomberg.com -site:reuters.com -site:wsj.com -site:ft.com -site:economist.com -site:barrons.com -site:marketwatch.com -site:investing.com -site:seekingalpha.com -site:morningstar.com -site:yahoo.com/finance -site:finance.yahoo.com -site:google.com/finance -site:cnbc.com -site:fool.com -site:thestreet.com -site:investopedia.com -site:kiplinger.com -site:money.com -site:bankrate.com -site:nerdwallet.com -site:valuepenguin.com -site:creditkarma.com -site:mint.com',
    '_paywall_exclude_health': '-site:webmd.com -site:mayoclinic.org -site:healthline.com -site:medicalnewstoday.com -site:everydayhealth.com -site:drugs.com -site:rxlist.com -site:medscape.com -site:uptodate.com -site:epocrates.com -site:clinicalkey.com -site:accessmedicine.com -site:statpearls.com -site:merckmanuals.com -site:msdmanuals.com -site:cochrane.org -site:pubmed.ncbi.nlm.nih.gov -site:ncbi.nlm.nih.gov',
    '_paywall_exclude_legal': '-site:westlaw.com -site:lexisnexis.com -site:bloomberglaw.com -site:fastcase.com -site:casetext.com -site:justia.com -site:findlaw.com -site:law.com -site:abajournal.com -site:nationallawjournal.com -site:law360.com -site:thelawyerdaily.com -site:legaltechnews.com -site:corporatecounsel.com -site:legalweek.com',

    // Platform-specific - site restriction is precise and safe
    'steam-games': 'site:store.steampowered.com',
    'gog-games': 'site:gog.com',
    'epic-games': 'site:epicgames.com',
    // EA App / Origin
    'ea-games': 'site:ea.com OR site:origin.com',
    // Ubisoft Connect
    'ubisoft-games': 'site:ubisoft.com OR site:uplay.com',
    // Battle.net
    'battlenet-games': 'site:battle.net',
    // Microsoft Store
    'microsoft-games': 'site:microsoft.com/store OR site:apps.microsoft.com',
    // Retro - emulation and ROM sites, but not too restrictive
    'retro-games': '(retro OR classic OR emulation OR ROM) (game OR console OR arcade) -site:youtube.com -site:twitch.tv -site:youtu.be',
    'itch-games': 'site:itch.io',
    // Browser games
    'browser-games': '(site:crazygames.com OR site:poki.com OR site:y8.com OR site:kongregate.com OR site:armorgames.com OR site:newgrounds.com) (game OR play)',
    // Mobile games
    'mobile-games': '(site:play.google.com OR site:apps.apple.com) (game OR gaming)',
    // Mods
    'game-mods': '(site:nexusmods.com OR site:moddb.com OR site:steamcommunity.com OR site:curseforge.com) (mod OR modding)',

    // === PIRATED / PRE-INSTALLED GAME SITES (from FMHY/PiratedGames) ===
    'pirated-games-index': '(site:reddit.com/r/PiratedGames OR site:cs.rin.ru OR site:privateersclub.com OR site:wotaku.moe OR site:everything.moe) (mega OR index OR download OR game)',
    'cs-rin-ru': 'site:cs.rin.ru OR site:csrin.org',
    'anker-games': 'site:ankergames.com OR site:ankergames.net',
    'steamrip': 'site:steamrip.com',
    'astral-games': 'site:astralgames.com OR site:astralgames.net',
    'gamebounty': 'site:gamebounty.com OR site:gamebounty.net',
    'kryoto': 'site:kryoto.com OR site:kryoto.net',
    'steamunderground': 'site:steamunderground.com OR site:steamunderground.net',
    'gog-revived': 'site:gog-revived.com OR site:gogrevived.com',
    'online-fix': 'site:online-fix.me',
    'zei-games': 'site:zeigames.com OR site:zeigames.net',
    'torrminatorr': 'site:torrminatorr.com OR site:torrminatorr.net',
    'g4u': 'site:g4u.to OR site:g4u.top',
    'scene-cat': 'site:scene.cat OR site:warez-chan.com',
    'gload': 'site:gload.cc OR site:gload.to',
    'steamgg': 'site:steamgg.net OR site:steamgg.com',
    'appnetica': 'site:appnetica.com OR site:appnetica.net',
    'cracked-games': 'site:cracked-games.com OR site:cracked-games.net',
    'elenemigos': 'site:elenemigos.com',
    'arkona': 'site:arkona.to OR site:arkona.cc',
    'icequeens': 'site:icequeens.net OR site:icequeens.to',
    'steamora': 'site:steamora.com OR site:steamora.net',
    'triahgames': 'site:triahgames.com',
    'gamepcfull': 'site:gamepcfull.com OR site:gamepcfull.net',
    'thedarkgames': 'site:thedarkgames.com OR site:thedarkgames.net',
    'gog-archive': 'site:gog-archive.com OR site:freegogpcgames.com',
    'vulpes-archives': 'site:thevulpesarchives.com OR site:vulpesarchives.com',
    'rutracker-games': 'site:rutracker.org (game OR games)',
    'irc-games': '(site:irc.rizon.net OR site:irc.rizon.net) (game OR games)',
    'f2p-games': 'site:freetogame.com OR site:acidplay.com',
    'cs-rin-tools': '(site:cs.rin.ru OR site:csrin.org) (tool OR enhancement OR steam-button OR steam-hover)',
    'game-search-engines': '(site:hizsearch.com OR site:virgilgamesearch.com OR site:gamedownloadcse.com OR site:gametorrentcse.com OR site:reddit.com/r/PiratedGames) (game OR download OR torrent)',
    'rom-heaven': 'site:romheaven.com OR site:cs.rin.ru (clean OR steam-files)',

    // === ENTERTAINMENT ===
    // Movies - focus on watch/stream info, avoid news/spoilers
    'movies': '(intitle:watch OR intitle:stream OR intitle:download OR inurl:watch) (movie OR film) -trailer -news -review',
    // Anime - similar to movies but anime-specific
    'anime-movies': '(intitle:watch OR intitle:stream OR intitle:episode) (anime OR アニメ) -trailer -news',
    // TV Shows - focus on episodes/seasons
    'tv-shows': '(intitle:watch OR intitle:stream OR intitle:episode OR intitle:season) (TV OR series OR show) -trailer -news -recap',
    // Music - focus on audio/lyrics/streaming
    'music': '(intitle:lyrics OR intitle:listen OR intitle:stream OR inurl:music OR inurl:audio) (song OR album OR artist OR track) -video -cover -remix',
    // Podcasts - focus on episodes/platforms
    'podcasts': '(intitle:episode OR intitle:podcast OR inurl:podcast OR inurl:episode) (podcast OR audio) -video',

    // === IMAGES & MEDIA ===
    // Images - broad image search
    'images': '(intitle:image OR intitle:photo OR intitle:wallpaper OR inurl:image OR inurl:photo) -site:pinterest.com',
    // Wallpapers - resolution-focused
    'wallpapers': '(intitle:wallpaper OR intitle:background) (4K OR 1080p OR 1440p OR 2160p OR HD) -site:pinterest.com',
    // Videos - video content focus
    'videos': '(intitle:video OR intitle:watch OR inurl:video) -site:youtube.com -site:tiktok.com -shorts',

    // === LEARNING & DOCUMENTATION ===
    // Documentation - official docs, guides, manuals
    'documentation': '(intitle:documentation OR intitle:docs OR intitle:manual OR intitle:guide OR intitle:reference OR inurl:docs OR inurl:documentation OR inurl:guide) -site:youtube.com -site:udemy.com -site:coursera.org',
    // Tutorials - how-to content
    'tutorials': '(intitle:tutorial OR intitle:how-to OR intitle:guide OR intitle:walkthrough OR inurl:tutorial OR inurl:how-to) -site:youtube.com',
    // Courses - structured learning
    'courses': '(intitle:course OR intitle:class OR intitle:training OR intitle:certification OR inurl:course OR inurl:learn) -site:youtube.com',

    // === SHOPPING ===
    // Shopping - product pages, prices, buy
    'shopping': '(intitle:buy OR intitle:price OR intitle:shop OR inurl:product OR inurl:shop OR inurl:buy) -site:youtube.com -review -comparison',
    // Deals - discounts, sales
    'deals': '(intitle:deal OR intitle:discount OR intitle:sale OR intitle:coupon OR intitle:promo OR inurl:deal OR inurl:discount OR inurl:sale) -site:youtube.com',

    // === DEVELOPMENT HOSTS ===
    // GitHub - code, repos, issues, gists
    'github-all': 'site:github.com',
    // GitLab - projects, issues, CI/CD
    'gitlab-all': 'site:gitlab.com',
    // GitHub AND GitLab only - the two major git hosts
    'github-gitlab': 'site:github.com OR site:gitlab.com',
    // Combined code hosts (all major platforms)
    'code-hosts': 'site:github.com OR site:gitlab.com OR site:bitbucket.org OR site:sourceforge.net',
    // Bitbucket
    'bitbucket': 'site:bitbucket.org',
    // SourceForge
    'sourceforge': 'site:sourceforge.net',
    // Package registries
    'npm': 'site:npmjs.com',
    'pypi': 'site:pypi.org',
    'maven': 'site:maven.org OR site:central.sonatype.com',
    'nuget': 'site:nuget.org',
    'crates': 'site:crates.io',
    'pub': 'site:pub.dev',
    'packagist': 'site:packagist.org',
    'docker': 'site:hub.docker.com',
    'github-packages': 'site:github.com OR site:npm.pkg.github.com',
    // CI/CD
    'github-actions': 'site:github.com inurl:actions',
    'gitlab-ci': 'site:gitlab.com inurl:pipelines',
    // API documentation
    'rapidapi': 'site:rapidapi.com',
    'postman': 'site:postman.com OR site:api.postman.com',

    // === TECHNICAL Q&A & COMMUNITY ===
    'stackoverflow': 'site:stackoverflow.com',
    'stackexchange': 'site:stackexchange.com',
    'superuser': 'site:superuser.com',
    'serverfault': 'site:serverfault.com',
    'askubuntu': 'site:askubuntu.com',
    'unix': 'site:unix.stackexchange.com',
    'software-engineering': 'site:softwareengineering.stackexchange.com',
    'security-se': 'site:security.stackexchange.com',
    'crypto-se': 'site:crypto.stackexchange.com',
    'devops': 'site:devops.stackexchange.com',
    'reddit-programming': 'site:reddit.com/r/programming OR site:reddit.com/r/coding OR site:reddit.com/r/learnprogramming',
    'reddit-sysadmin': 'site:reddit.com/r/sysadmin OR site:reddit.com/r/devops OR site:reddit.com/r/homelab',
    'reddit-security': 'site:reddit.com/r/netsec OR site:reddit.com/r/security OR site:reddit.com/r/hacking',
    'hackernews': 'site:news.ycombinator.com',
    'lobste.rs': 'site:lobste.rs',

    // === SECURITY & VULNERABILITIES ===
    'cve': 'site:cve.mitre.org OR site:nvd.nist.gov',
    'exploit-db': 'site:exploit-db.com',
    'cwe': 'site:cwe.mitre.org',
    'capec': 'site:capec.mitre.org',
    'owasp': 'site:owasp.org',
    'security-advisories': '(intitle:advisory OR intitle:security OR intitle:vulnerability) (site:github.com OR site:gitlab.com OR site:bitbucket.org)',
    'pentesting': '(intitle:pentest OR intitle:penetration OR intitle:red team) -site:youtube.com',
    'bug-bounty': '(intitle:"bug bounty" OR intitle:bounty) (site:hackerone.com OR site:bugcrowd.com OR site:intigriti.com)',

    // === ACADEMIC & RESEARCH ===
    'arxiv': 'site:arxiv.org',
    'pubmed': 'site:pubmed.ncbi.nlm.nih.gov',
    'scholar': 'site:scholar.google.com',
    'semantic-scholar': 'site:semanticscholar.org',
    'ieee': 'site:ieee.org OR site:ieeexplore.ieee.org',
    'acm': 'site:acm.org OR site:dl.acm.org',
    'springer': 'site:springer.com OR site:link.springer.com',
    'elsevier': 'site:sciencedirect.com OR site:elsevier.com',
    'researchgate': 'site:researchgate.net',
    'orcid': 'site:orcid.org',
    'doi': 'site:doi.org',
    'openalex': 'site:openalex.org',
    'papers-with-code': 'site:paperswithcode.com',
    'huggingface': 'site:huggingface.co',
    'kaggle': 'site:kaggle.com',
    'zenodo': 'site:zenodo.org',
    'figshare': 'site:figshare.com',
    'dryad': 'site:datadryad.org',

    // === DATASETS & STATISTICS ===
    'datasets': '(intitle:dataset OR intitle:data OR inurl:dataset) (site:kaggle.com OR site:github.com OR site:data.gov OR site:data.worldbank.org OR site:eurostat.ec.europa.eu)',
    'government-data': 'site:data.gov OR site:data.gov.uk OR site:data.europa.eu OR site:stat.gov',
    'world-bank': 'site:data.worldbank.org',
    'un-data': 'site:data.un.org',
    'who-data': 'site:who.int/data',
    'imf-data': 'site:imf.org/data',
    'oecd-data': 'site:stats.oecd.org',
    'census': 'site:census.gov',
    'ons': 'site:ons.gov.uk',
    'destatis': 'site:destatis.de',
    'insee': 'site:insee.fr',
    'istat': 'site:istat.it',
    'cbs': 'site:cbs.nl',
    'statcan': 'site:statcan.gc.ca',
    'abs': 'site:abs.gov.au',
    'statsnz': 'site:stats.govt.nz',
    'ibge': 'site:ibge.gov.br',

    // === GOVERNMENT & LEGAL ===
    'laws': '(intitle:law OR intitle:statute OR intitle:act OR intitle:regulation) (site:gov OR site:legislation.gov.uk OR site:bundesrecht.juris.de OR site:legifrance.gouv.fr)',
    'court-cases': '(intitle:court OR intitle:case OR intitle:judgment) (site:supremecourt.gov OR site:bailii.org OR site:curia.europa.eu OR site:ecfr.gov)',
    'patents': '(site:patents.google.com OR site:uspto.gov OR site:epo.org OR site:wipo.int)',
    'trademarks': '(site:tmsearch.uspto.gov OR site:euipo.europa.eu OR site:wipo.int)',
    'regulations': '(intitle:regulation OR intitle:compliance OR intitle:standard) (site:gov OR site:iso.org OR site:iec.ch OR site:nist.gov)',
    'gdpr': '(intitle:GDPR OR intitle:"data protection") (site:eur-lex.europa.eu OR site:edpb.europa.eu OR site:ico.org.uk)',
    'contracts': '(intitle:contract OR intitle:agreement OR intitle:template) (legal OR law)',

    // === HEALTH & MEDICAL ===
    'pubmed': 'site:pubmed.ncbi.nlm.nih.gov',
    'clinical-trials': 'site:clinicaltrials.gov OR site:clinicaltrialsregister.eu OR site:who.int/clinical-trials',
    'cochrane': 'site:cochranelibrary.com',
    'nice': 'site:nice.org.uk',
    'fda': 'site:fda.gov',
    'ema': 'site:ema.europa.eu',
    'mhra': 'site:mhra.gov.uk',
    'health-canada': 'site:hc-sc.gc.ca',
    'tga': 'site:tga.gov.au',
    'pmda': 'site:pmda.go.jp',
    'cdc': 'site:cdc.gov',
    'who': 'site:who.int',
    'nih': 'site:nih.gov',
    'nhs': 'site:nhs.uk',
    'mayo-clinic': 'site:mayoclinic.org',
    'webmd': 'site:webmd.com',
    'medscape': 'site:medscape.com',
    'drugs': 'site:drugs.com OR site:rxlist.com OR site:medlineplus.gov',
    'icd': 'site:icd.who.int OR site:icd10data.com',

    // === FINANCE & CRYPTO ===
    'stocks': '(intitle:stock OR intitle:share OR intitle:equity) (site:finance.yahoo.com OR site:bloomberg.com OR site:reuters.com OR site:marketwatch.com OR site:investing.com)',
    'crypto': '(intitle:crypto OR intitle:bitcoin OR intitle:ethereum OR intitle:defi OR intitle:nft) (site:coingecko.com OR site:coinmarketcap.com OR site:coinbase.com OR site:binance.com OR site:kraken.com OR site:defillama.com)',
    'forex': '(intitle:forex OR intitle:currency OR intitle:fx) (site:forexfactory.com OR site:dailyfx.com OR site:investing.com)',
    'commodities': '(intitle:commodity OR intitle:gold OR intitle:oil OR intitle:silver) (site:kitco.com OR site:investing.com)',
    'bonds': '(intitle:bond OR intitle:treasury OR intitle:yield) (site:treasury.gov OR site:investing.com)',
    'etf': '(intitle:ETF OR intitle:"exchange traded") (site:etf.com OR site:etfdb.com OR site:morningstar.com)',
    'mutual-funds': '(intitle:"mutual fund" OR intitle:fund) (site:morningstar.com OR site:lipper.com)',
    'fintel': 'site:fintel.io',
    'sec-filings': 'site:sec.gov OR site:sedar.com OR site:companieshouse.gov.uk',
    'insider-trading': '(intitle:insider OR intitle:form 4) (site:sec.gov OR site:openinsider.com)',

    // === JOBS & CAREERS ===
    'jobs': '(intitle:job OR intitle:career OR intitle:hiring OR intitle:position) (site:linkedin.com OR site:indeed.com OR site:glassdoor.com OR site:monster.com OR site:ziprecruiter.com OR site:wellfound.com)',
    'remote-jobs': '(intitle:remote OR intitle:"work from home") (site:remoteok.io OR site:weworkremotely.com OR site:flexjobs.com OR site:jobs.lever.co OR site:boards.greenhouse.io)',
    'salaries': '(intitle:salary OR intitle:compensation OR intitle:pay) (site:levels.fyi OR site:glassdoor.com OR site:payscale.com OR site:salary.com OR site:blind.app)',
    'companies': '(intitle:company OR intitle:employer) (site:crunchbase.com OR site:pitchbook.com OR site:linkedin.com OR site:angellist.com)',
    'startups': '(intitle:startup OR intitle:founder OR intitle:seed OR intitle:series) (site:crunchbase.com OR site:techcrunch.com OR site:ycombinator.com)',
    'freelance': '(intitle:freelance OR intitle:contractor OR intitle:gig) (site:upwork.com OR site:freelancer.com OR site:toptal.com OR site:fiverr.com)',
    'visa-jobs': '(intitle:visa OR intitle:sponsorship OR intitle:H1B OR intitle:L1) (site:myvisajobs.com OR site:h1bdata.info)',

    // === REAL ESTATE ===
    'real-estate': '(intitle:property OR intitle:real estate OR intitle:house OR intitle:apartment) (site:zillow.com OR site:redfin.com OR site:realtor.com OR site:rightmove.co.uk OR site:zoopla.co.uk OR site:immobilienscout24.de OR site:seloger.com OR site:idealista.com OR site:funda.nl)',
    'rentals': '(intitle:rent OR intitle:rental OR intitle:lease) (site:zillow.com OR site:apartments.com OR site:rightmove.co.uk OR site:immowelt.de)',
    'commercial-re': '(intitle:commercial OR intitle:office OR intitle:retail OR intitle:industrial) (site:loopnet.com OR site:crexi.com OR site:costar.com)',
    'land': '(intitle:land OR intitle:lot OR intitle:acreage) (site:landwatch.com OR site:landsofamerica.com OR site:landandfarm.com)',

    // === TRAVEL & HOSPITALITY ===
    'flights': '(intitle:flight OR intitle:airline OR intitle:airfare) (site:skyscanner.net OR site:kayak.com OR site:google.com/travel/flights OR site:momondo.com OR site:expedia.com)',
    'hotels': '(intitle:hotel OR intitle:accommodation OR intitle:stay) (site:booking.com OR site:hotels.com OR site:expedia.com OR site:airbnb.com OR site:tripadvisor.com)',
    'travel-guides': '(intitle:guide OR intitle:travel OR intitle:itinerary) (site:lonelyplanet.com OR site:roughguides.com OR site:wikitravel.org OR site:wikivoyage.org)',
    'visas': '(intitle:visa OR intitle:passport OR intitle:immigration) (site:gov OR site:embassy OR site:visahq.com OR site:iatatravelcentre.com)',
    'trains': '(intitle:train OR intitle:rail OR intitle:eurail) (site:railway.com OR site:omio.com OR site:trainline.com OR site:eurail.com OR site:b-europe.com OR site:renfe.com OR site:sncf.com OR site:dbnavigator.de)',
    'cruises': '(intitle:cruise) (site:cruisecritic.com OR site:cruisedirect.com OR site:royalcaribbean.com OR site:carnival.com)',

    // === FOOD & RECIPES ===
    'recipes': '(intitle:recipe OR intitle:ingredients OR intitle:cooking) (site:allrecipes.com OR site:foodnetwork.com OR site:epicurious.com OR site:seriouseats.com OR site:budgetbytes.com OR site:kingarthurbaking.com OR site:smittenkitchen.com)',
    'restaurants': '(intitle:restaurant OR intitle:menu OR intitle:review) (site:yelp.com OR site:tripadvisor.com OR site:google.com/maps OR site:opentable.com OR site:resy.com OR site:michelin.com)',
    'nutrition': '(intitle:nutrition OR intitle:calories OR intitle:macro) (site:nutritiondata.self.com OR site:myfitnesspal.com OR site:cronometer.com OR site:usda.gov)',
    'food-safety': '(intitle:recall OR intitle:safety OR intitle:allergy) (site:fda.gov OR site:fsis.usda.gov OR site:foodsafety.gov OR site:efsa.europa.eu)',

    // === AUTOMOTIVE ===
    'cars': '(intitle:car OR intitle:vehicle OR intitle:automobile) (site:edmunds.com OR site:kbb.com OR site:cars.com OR site:autotrader.com OR site:carvana.com OR site:truecar.com OR site:autolist.com)',
    'car-parts': '(intitle:part OR intitle:auto parts OR intitle:replacement) (site:rockauto.com OR site:partsgeek.com OR site:amazon.com OR site:ebay.com OR site:fcpeuro.com OR site:ecstuning.com)',
    'car-repair': '(intitle:repair OR intitle:fix OR intitle:maintenance OR intitle:diagnostic) (site:repairpal.com OR site:autozone.com OR site:oreillyauto.com OR site:chilton.com OR site:haynes.com OR site:youtube.com)',
    'ev': '(intitle:electric OR intitle:EV OR intitle:"electric vehicle") (site:insideevs.com OR site:electrek.co OR site:tesla.com OR site:chargepoint.com OR site:plugshare.com)',

    // === SCIENCE & TECHNOLOGY ===
    'physics': '(intitle:physics OR intitle:quantum OR intitle:particle) (site:arxiv.org OR site:aps.org OR site:iopscience.iop.org)',
    'chemistry': '(intitle:chemistry OR intitle:chemical OR intitle:molecule) (site:pubs.acs.org OR site:rsc.org OR site:chemspider.com OR site:pubchem.ncbi.nlm.nih.gov)',
    'biology': '(intitle:biology OR intitle:genetics OR intitle:genomics OR intitle:proteomics) (site:ncbi.nlm.nih.gov OR site:ensembl.org OR site:uniprot.org OR site:pdb.org)',
    'astronomy': '(intitle:astronomy OR intitle:astrophysics OR intitle:space) (site:nasa.gov OR site:esa.int OR site:arxiv.org OR site:skyandtelescope.org)',
    'earth-science': '(intitle:geology OR intitle:climate OR intitle:earth OR intitle:ocean) (site:usgs.gov OR site:noaa.gov OR site:copernicus.eu OR site:earthdata.nasa.gov)',
    'engineering': '(intitle:engineering OR intitle:mechanical OR intitle:electrical OR intitle:civil OR intitle:chemical) (site:asme.org OR site:ieee.org OR site:ice.org OR site:aiche.org)',
    'standards': '(intitle:standard OR intitle:specification OR intitle:RFC) (site:iso.org OR site:iec.ch OR site:ietf.org OR site:w3.org OR site:ecma-international.org OR site:omg.org)',

    // === EDUCATION ===
    'universities': '(intitle:university OR intitle:college OR intitle:admission) (site:edu OR site:ac.uk OR site:edu.au OR site:edu.cn OR site:edu.in OR site:uni.de)',
    'scholarships': '(intitle:scholarship OR intitle:grant OR intitle:fellowship) (site:fastweb.com OR site:scholarships.com OR site:chegg.com OR site:fulbright.org OR site:daad.de OR site:campusfrance.org OR site:studyportals.com)',
    'online-courses': '(intitle:course OR intitle:mooc OR intitle:certificate) (site:coursera.org OR site:edx.org OR site:udemy.com OR site:pluralsight.com OR site:linkedin.com/learning OR site:skillshare.com OR site:futurelearn.com OR site:khanacademy.org OR site:ocw.mit.edu OR site:open.edu)',
    'bootcamps': '(intitle:bootcamp OR intitle:coding bootcamp) (site:coursereport.com OR site:switchup.org OR site:careerkarma.com)',
    'language-learning': '(intitle:language OR intitle:learn) (site:duolingo.com OR site:babbel.com OR site:rosettastone.com OR site:memrise.com OR site:busuu.com OR site:lingq.com OR site:ankiweb.net)',

    // === NEWS & MEDIA ===
    'news': '(intitle:news OR intitle:breaking OR intitle:latest) (site:reuters.com OR site:apnews.com OR site:bbc.com OR site:cnn.com OR site:nytimes.com OR site:theguardian.com OR site:washingtonpost.com OR site:wsj.com OR site:ft.com OR site:economist.com OR site:bloomberg.com)',
    'tech-news': '(intitle:tech OR intitle:technology OR intitle:AI OR intitle:startup) (site:techcrunch.com OR site:theverge.com OR site:ars-technica.com OR site:wired.com OR site:engadget.com OR site:gizmodo.com OR site:venturebeat.com OR site:zdnet.com OR site:theregister.com)',
    'science-news': '(intitle:science OR intitle:research OR intitle:discovery) (site:nature.com OR site:science.org OR site:scientificamerican.com OR site:nationalgeographic.com OR site:newscientist.com)',
    'press-releases': '(intitle:"press release" OR intitle:announcement) (site:prnewswire.com OR site:businesswire.com OR site:globenewswire.com OR site:einpresswire.com)',

    // === SOCIAL & COMMUNITY ===
    // Social Media Platforms (individual)
    'facebook': 'site:facebook.com',
    'instagram': 'site:instagram.com',
    'twitter': 'site:x.com OR site:twitter.com',
    'threads': 'site:threads.net',
    // Chat & Streaming Platforms (individual)
    'discord': 'site:discord.com OR site:discord.gg',
    'twitch': 'site:twitch.tv',
    'telegram': 'site:t.me OR site:telegram.me',
    'slack': 'site:slack.com OR site:join.slack.com',
    'matrix': 'site:matrix.to OR site:matrix.org',
    // Federated/Decentralized
    'mastodon': 'site:mastodon.social OR site:mastodon.online OR site:fosstodon.org OR site:mas.to OR site:mstdn.social',
    'lemmy': 'site:lemmy.ml OR site:lemmy.world OR site:sh.itjust.works OR site:discuss.tchncs.de',
    // Combined groups
    'social-media': 'site:facebook.com OR site:instagram.com OR site:x.com OR site:twitter.com OR site:threads.net',
    'chat-streaming': 'site:discord.com OR site:discord.gg OR site:twitch.tv OR site:t.me OR site:telegram.me OR site:slack.com OR site:join.slack.com OR site:matrix.to OR site:matrix.org',
    // Technical Communities
    'reddit': 'site:reddit.com',
    'reddit-tech': 'site:reddit.com/r/technology OR site:reddit.com/r/programming OR site:reddit.com/r/gadgets OR site:reddit.com/r/hardware OR site:reddit.com/r/opensource',
    'reddit-science': 'site:reddit.com/r/science OR site:reddit.com/r/askscience OR site:reddit.com/r/space OR site:reddit.com/r/biology OR site:reddit.com/r/physics',
    'stack-overflow': 'site:stackoverflow.com',
    'quora': 'site:quora.com',
    'medium': 'site:medium.com',
    'dev-to': 'site:dev.to',
    'hashnode': 'site:hashnode.dev',

    // === DESIGN & CREATIVE ===
    'ui-design': '(intitle:UI OR intitle:"user interface" OR intitle:design) (site:dribbble.com OR site:behance.net OR site:figma.com OR site:uizard.io OR site:uimovement.com)',
    'ux-design': '(intitle:UX OR intitle:"user experience" OR intitle:usability) (site:nngroup.com OR site:uxplanet.org OR site:uxdesign.cc OR site:medium.com)',
    'graphic-design': '(intitle:graphic OR intitle:illustration OR intitle:vector) (site:freepik.com OR site:vecteezy.com OR site:unsplash.com OR site:pexels.com OR site:pixabay.com)',
    'fonts': '(intitle:font OR intitle:typeface OR intitle:typography) (site:fonts.google.com OR site:dafont.com OR site:fontshare.com OR site:fontsquirrel.com OR site:adobe.com/fonts OR site:monotype.com)',
    'icons': '(intitle:icon OR intitle:svg OR intitle:"icon set") (site:fontawesome.com OR site:feathericons.com OR site:heroicons.com OR site:lucide.dev OR site:tabler-icons.io OR site:phosphoricons.com)',
    'color-palettes': '(intitle:color OR intitle:palette OR intitle:scheme) (site:coolors.co OR site:colorhunt.co OR site:adobe.com/color OR site:paletton.com OR site:color.adobe.com)',
    'stock-photos': '(intitle:photo OR intitle:image OR intitle:stock) (site:unsplash.com OR site:pexels.com OR site:pixabay.com OR site:shutterstock.com OR site:istockphoto.com OR site:gettyimages.com OR site:adobe.com/stock)',
    'video-assets': '(intitle:video OR intitle:footage OR intitle:motion) (site:videvo.net OR site:mazwai.com OR site:coverr.co OR site:pixabay.com/videos OR site:pexels.com/videos)',
    'audio-assets': '(intitle:audio OR intitle:sound OR intitle:music OR intitle:sfx) (site:freesound.org OR site:zapsplat.com OR site:epidemicsound.com OR site:artlist.io OR site:audiojungle.net OR site:premiumbeat.com)',

    // === MOBILE APPS ===
    'ios-apps': '(intitle:iOS OR intitle:iphone OR intitle:ipad OR intitle:app store) (site:apps.apple.com)',
    'android-apps': '(intitle:android OR intitle:play store OR intitle:google play) (site:play.google.com)',
    'f-droid': 'site:f-droid.org',
    'apk': '(intitle:APK OR intitle:download) (site:apkmirror.com OR site:apkpure.com OR site:uptodown.com)',
    'progressive-web-apps': '(intitle:PWA OR intitle:"progressive web") (site:web.app OR site:pwa-directory.com)',

    // === IoT & HARDWARE ===
    'arduino': '(intitle:arduino OR intitle:esp32 OR intitle:esp8266) (site:arduino.cc OR site:github.com OR site:hackster.io OR site:instructables.com)',
    'raspberry-pi': '(intitle:"raspberry pi" OR intitle:raspberrypi) (site:raspberrypi.com OR site:github.com OR site:hackster.io)',
    'electronics': '(intitle:electronics OR intitle:circuit OR intitle:PCB OR intitle:schematic) (site:digikey.com OR site:mouser.com OR site:lcsc.com OR site:jlcpcb.com OR site:easyeda.com OR site:kicad.org OR site:eagle.autodesk.com OR site:altium.com)',
    '3d-printing': '(intitle:"3D print" OR intitle:STL OR intitle:filament OR intitle:slicer) (site:thingiverse.com OR site:printables.com OR site:cults3d.com OR site:myminifactory.com OR site:yeggi.com OR site:github.com)',
    'cnc': '(intitle:CNC OR intitle:g-code OR intitle:machining) (site:cnccookbook.com OR site:linuxcnc.org OR site:fusion360.com)',
    'home-automation': '(intitle:"home assistant" OR intitle:"home automation" OR intitle:smarthome OR intitle:iot) (site:home-assistant.io OR site:esphome.io OR site:tasmota.github.io OR site:openhab.org OR site:domoticz.com)',

    // === AI & MACHINE LEARNING ===
    'ml-papers': '(intitle:machine learning OR intitle:deep learning OR intitle:neural OR intitle:transformer) (site:arxiv.org OR site:paperswithcode.com OR site:openreview.net)',
    'ml-models': '(intitle:model OR intitle:weights OR intitle:checkpoint) (site:huggingface.co OR site:github.com OR site:modelscope.cn OR site:civitai.com)',
    'ml-datasets': '(intitle:dataset OR intitle:benchmark) (site:kaggle.com OR site:huggingface.co/datasets OR site:paperswithcode.com/datasets OR site:openml.org OR site:uci.edu)',
    'llm': '(intitle:LLM OR intitle:"large language" OR intitle:GPT OR intitle:LLaMA OR intitle:Mistral OR intitle:Claude) (site:huggingface.co OR site:github.com OR site:ollama.com OR site:lmstudio.ai)',
    'computer-vision': '(intitle:"computer vision" OR intitle:YOLO OR intitle:segmentation OR intitle:detection) (site:github.com OR site:arxiv.org OR site:paperswithcode.com)',
    'nlp': '(intitle:NLP OR intitle:"natural language" OR intitle:tokenizer OR intitle:embedding) (site:huggingface.co OR site:github.com OR site:arxiv.org)',
    'ai-tools': '(intitle:AI OR intitle:"artificial intelligence") (site:github.com OR site:huggingface.co OR site:replicate.com OR site:fal.ai OR site:runpod.io OR site:modal.com)',

    // === CRYPTO & BLOCKCHAIN ===
    'defi': '(intitle:DeFi OR intitle:"decentralized finance" OR intitle:yield) (site:defillama.com OR site:coingecko.com OR site:coinmarketcap.com OR site:github.com)',
    'nft': '(intitle:NFT OR intitle:"non-fungible") (site:opensea.io OR site:blur.io OR site:magiceden.io OR site:looksrare.org OR site:foundation.app OR site:superrare.com)',
    'smart-contracts': '(intitle:"smart contract" OR intitle:solidity OR intitle:vyper) (site:github.com OR site:etherscan.io OR site:bscscan.com OR site:polygonscan.com OR site:arbiscan.io OR site:optimistic.etherscan.io)',
    'web3': '(intitle:Web3 OR intitle:web3 OR intitle:dapp OR intitle:wallet) (site:github.com OR site:alchemy.com OR site:infura.io OR site:quicknode.com OR site:moralis.io OR site:thirdweb.com)',
    'blockchain-explorers': '(site:etherscan.io OR site:blockchain.com OR site:blockchair.com OR site:explorer.btc.com OR site:mempool.space)',

    // === LEGAL & COMPLIANCE ===
    'terms-of-service': '(intitle:"terms of service" OR intitle:"terms and conditions" OR intitle:ToS)',
    'privacy-policy': '(intitle:"privacy policy" OR intitle:"privacy notice")',
    'cookies': '(intitle:cookie OR intitle:consent) (policy OR notice)',
    'accessibility': '(intitle:accessibility OR intitle:WCAG OR intitle:Section 508) (site:w3.org OR site:gov OR site:adagov.org)',

    // === NON-PROFIT & CHARITY ===
    'charities': '(intitle:charity OR intitle:nonprofit OR intitle:NGO OR intitle:foundation) (site:guidestar.org OR site:charitynavigator.org OR site:givewell.org OR site:globalgiving.org)',
    'volunteering': '(intitle:volunteer OR intitle:volunteering) (site:volunteermatch.org OR site:idealist.org OR site:allforgood.org OR site:catchafire.org)',
    'grants': '(intitle:grant OR intitle:funding OR intitle:RFP) (site:grants.gov OR site:foundationcenter.org OR site:candid.org)',

    // === GOVERNMENT SERVICES ===
    'taxes': '(intitle:tax OR intitle:IRS OR intitle:HMRC OR intitle:ATO OR intitle:CRA OR intitle:Finanzamt OR intitle:Impots) (site:gov)',
    'licenses': '(intitle:license OR intitle:permit OR intitle:registration) (site:gov)',
    'passports': '(intitle:passport OR intitle:citizenship) (site:gov OR site:embassy)',
    'voting': '(intitle:vote OR intitle:election OR intitle:register) (site:gov OR site:vote.gov OR site:usa.gov)',
    'benefits': '(intitle:benefit OR intitle:welfare OR intitle:unemployment OR intitle:disability OR intitle:pension) (site:gov OR site:ssa.gov OR site:dwp.gov.uk OR site:service-public.fr)'
};

/**
 * PLACEHOLDER TEXTS
 * Dynamic placeholder based on category type
 */
export const CATEGORY_PLACEHOLDERS = {
    // Documents
    'documents': 'Search any document (resume, report, budget, slides)...',
    'pdf-documents': 'Search PDF files (CV, resume, manual, ebook)...',
    'word-documents': 'Search Word files (resume, letter, report)...',
    'excel-documents': 'Search Excel files (budget, spreadsheet, data)...',
    'ppt-documents': 'Search PowerPoint files (slides, presentation, pitch)...',
    'text-documents': 'Search text files (notes, readme, config, log)...',

    // Software & Systems
    'software': 'Enter SOFTWARE name (Adobe, Microsoft, Zoom, VLC)...',
    'os': 'Enter OPERATING SYSTEM (Windows 11, Ubuntu, macOS, Arch)...',
    'programming-languages': 'Enter LANGUAGE or TOPIC (Python, Java, Rust, React)...',

    // Games
    'games': 'Enter GAME name (Cyberpunk, Elden Ring, Stardew Valley)...',
    'downloadable-games': 'Enter PC GAME for DOWNLOAD (repack, torrent, direct)...',
    'steam-games': 'Enter STEAM game name...',
    'gog-games': 'Enter GOG game name...',
    'epic-games': 'Enter EPIC game name...',
    'ea-games': 'Enter EA/ORIGIN game name...',
    'ubisoft-games': 'Enter UBISOFT game name...',
    'battlenet-games': 'Enter BATTLE.NET game name...',
    'microsoft-games': 'Enter MICROSOFT STORE game name...',
    'retro-games': 'Enter RETRO game (SNES, NES, DOS, PS1)...',
    'itch-games': 'Enter INDIE game name...',
    'browser-games': 'Enter BROWSER game...',
    'mobile-games': 'Enter MOBILE game...',
    'game-mods': 'Enter GAME MOD name...',

    // Entertainment
    'movies': 'Enter MOVIE name (Inception, Matrix, Dune)...',
    'anime-movies': 'Enter ANIME name (Attack on Titan, Spirited Away)...',
    'tv-shows': 'Enter TV SHOW (Breaking Bad, Dark, The Office)...',
    'music': 'Enter SONG, ALBUM or ARTIST...',
    'podcasts': 'Enter PODCAST name...',

    // Images & Media
    'images': 'Enter IMAGE subject (nature, city, abstract, portrait)...',
    'wallpapers': 'Enter WALLPAPER type (4K, gaming, minimal, anime)...',
    'videos': 'Enter VIDEO topic...',

    // Learning
    'documentation': 'Search DOCUMENTATION (API, library, framework)...',
    'tutorials': 'Search TUTORIAL (how-to, guide, step-by-step)...',
    'courses': 'Search COURSE (topic, platform, certification)...',

    // Shopping
    'shopping': 'Enter PRODUCT to buy...',
    'deals': 'Search DEALS and discounts...',

    // General
    'general': 'Enter ANY search term...',
    'search-any': 'Enter ANY search term...',

    // Development Hosts
    'github-all': 'Search GITHUB (code, repos, issues, users)...',
    'gitlab-all': 'Search GITLAB (projects, issues, CI/CD)...',
    'github-gitlab': 'Search GITHUB & GITLAB (code, repos, issues)...',
    'code-hosts': 'Search ALL CODE HOSTS (GitHub, GitLab, Bitbucket, SourceForge)...',
    'bitbucket': 'Search BITBUCKET...',
    'sourceforge': 'Search SOURCEFORGE...',
    'npm': 'Search NPM packages...',
    'pypi': 'Search PyPI packages...',
    'maven': 'Search MAVEN Central...',
    'nuget': 'Search NuGet packages...',
    'crates': 'Search CRATES.IO (Rust)...',
    'pub': 'Search PUB.DEV (Dart/Flutter)...',
    'packagist': 'Search PACKAGIST (PHP)...',
    'docker': 'Search DOCKER HUB images...',
    'github-packages': 'Search GITHUB PACKAGES...',
    'github-actions': 'Search GITHUB ACTIONS...',
    'gitlab-ci': 'Search GITLAB CI/CD...',
    'rapidapi': 'Search RAPIDAPI...',
    'postman': 'Search POSTMAN APIs...',

    // Technical Q&A & Community
    'stackoverflow': 'Search STACKOVERFLOW...',
    'stackexchange': 'Search STACKEXCHANGE...',
    'superuser': 'Search SUPERUSER...',
    'serverfault': 'Search SERVERFAULT...',
    'askubuntu': 'Search ASKUBUNTU...',
    'unix': 'Search UNIX & LINUX...',
    'software-engineering': 'Search SOFTWARE ENGINEERING...',
    'security-se': 'Search SECURITY.STACKEXCHANGE...',
    'crypto-se': 'Search CRYPTO.STACKEXCHANGE...',
    'devops': 'Search DEVOPS.STACKEXCHANGE...',
    'reddit-programming': 'Search REDDIT PROGRAMMING...',
    'reddit-sysadmin': 'Search REDDIT SYSADMIN/DEVOPS...',
    'reddit-security': 'Search REDDIT SECURITY...',
    'hackernews': 'Search HACKER NEWS...',
    'lobste.rs': 'Search LOBSTE.RS...',

    // Security & Vulnerabilities
    'cve': 'Search CVE DATABASE...',
    'exploit-db': 'Search EXPLOIT-DB...',
    'cwe': 'Search CWE...',
    'capec': 'Search CAPEC...',
    'owasp': 'Search OWASP...',
    'security-advisories': 'Search SECURITY ADVISORIES...',
    'pentesting': 'Search PENTESTING...',
    'bug-bounty': 'Search BUG BOUNTY...',

    // Academic & Research
    'arxiv': 'Search ARXIV preprints...',
    'pubmed': 'Search PUBMED...',
    'scholar': 'Search GOOGLE SCHOLAR...',
    'semantic-scholar': 'Search SEMANTIC SCHOLAR...',
    'ieee': 'Search IEEE XPLORE...',
    'acm': 'Search ACM DIGITAL LIBRARY...',
    'springer': 'Search SPRINGER...',
    'elsevier': 'Search ELSEVIER/SCIENCE DIRECT...',
    'researchgate': 'Search RESEARCHGATE...',
    'orcid': 'Search ORCID...',
    'doi': 'Search DOI...',
    'openalex': 'Search OPENALEX...',
    'papers-with-code': 'Search PAPERS WITH CODE...',
    'huggingface': 'Search HUGGING FACE...',
    'kaggle': 'Search KAGGLE...',
    'zenodo': 'Search ZENODO...',
    'figshare': 'Search FIGSHARE...',
    'dryad': 'Search DRYAD...',

    // Datasets & Statistics
    'datasets': 'Search DATASETS (Kaggle, GitHub, Gov portals)...',
    'government-data': 'Search GOVERNMENT DATA portals...',
    'world-bank': 'Search WORLD BANK DATA...',
    'un-data': 'Search UN DATA...',
    'who-data': 'Search WHO DATA...',
    'imf-data': 'Search IMF DATA...',
    'oecd-data': 'Search OECD DATA...',
    'census': 'Search US CENSUS...',
    'ons': 'Search UK ONS...',
    'destatis': 'Search DESTATIS (Germany)...',
    'insee': 'Search INSEE (France)...',
    'istat': 'Search ISTAT (Italy)...',
    'cbs': 'Search CBS (Netherlands)...',
    'statcan': 'Search STATCAN (Canada)...',
    'abs': 'Search ABS (Australia)...',
    'statsnz': 'Search STATS NZ...',
    'ibge': 'Search IBGE (Brazil)...',

    // Government & Legal
    'laws': 'Search LAWS & STATUTES...',
    'court-cases': 'Search COURT CASES...',
    'patents': 'Search PATENTS...',
    'trademarks': 'Search TRADEMARKS...',
    'regulations': 'Search REGULATIONS & STANDARDS...',
    'gdpr': 'Search GDPR & DATA PROTECTION...',
    'contracts': 'Search CONTRACT TEMPLATES...',

    // Health & Medical
    'pubmed': 'Search PUBMED...',
    'clinical-trials': 'Search CLINICAL TRIALS...',
    'cochrane': 'Search COCHRANE...',
    'nice': 'Search NICE GUIDELINES...',
    'fda': 'Search FDA...',
    'ema': 'Search EMA...',
    'mhra': 'Search MHRA...',
    'health-canada': 'Search HEALTH CANADA...',
    'tga': 'Search TGA (Australia)...',
    'pmda': 'Search PMDA (Japan)...',
    'cdc': 'Search CDC...',
    'who': 'Search WHO...',
    'nih': 'Search NIH...',
    'nhs': 'Search NHS...',
    'mayo-clinic': 'Search MAYO CLINIC...',
    'webmd': 'Search WEBMD...',
    'medscape': 'Search MEDSCAPE...',
    'drugs': 'Search DRUG INFO...',
    'icd': 'Search ICD CODES...',

    // Finance & Crypto
    'stocks': 'Search STOCKS...',
    'crypto': 'Search CRYPTO...',
    'forex': 'Search FOREX...',
    'commodities': 'Search COMMODITIES...',
    'bonds': 'Search BONDS...',
    'etf': 'Search ETFs...',
    'mutual-funds': 'Search MUTUAL FUNDS...',
    'fintel': 'Search FINTEL...',
    'sec-filings': 'Search SEC FILINGS...',
    'insider-trading': 'Search INSIDER TRADING...',

    // Jobs & Careers
    'jobs': 'Search JOBS...',
    'remote-jobs': 'Search REMOTE JOBS...',
    'salaries': 'Search SALARIES...',
    'companies': 'Search COMPANIES...',
    'startups': 'Search STARTUPS...',
    'freelance': 'Search FREELANCE...',
    'visa-jobs': 'Search VISA SPONSORSHIP JOBS...',

    // Real Estate
    'real-estate': 'Search REAL ESTATE...',
    'rentals': 'Search RENTALS...',
    'commercial-re': 'Search COMMERCIAL REAL ESTATE...',
    'land': 'Search LAND...',

    // Travel & Hospitality
    'flights': 'Search FLIGHTS...',
    'hotels': 'Search HOTELS...',
    'travel-guides': 'Search TRAVEL GUIDES...',
    'visas': 'Search VISAS...',
    'trains': 'Search TRAINS...',
    'cruises': 'Search CRUISES...',

    // Food & Recipes
    'recipes': 'Search RECIPES...',
    'restaurants': 'Search RESTAURANTS...',
    'nutrition': 'Search NUTRITION...',
    'food-safety': 'Search FOOD SAFETY...',

    // Automotive
    'cars': 'Search CARS...',
    'car-parts': 'Search CAR PARTS...',
    'car-repair': 'Search CAR REPAIR...',
    'ev': 'Search ELECTRIC VEHICLES...',

    // Science & Technology
    'physics': 'Search PHYSICS...',
    'chemistry': 'Search CHEMISTRY...',
    'biology': 'Search BIOLOGY...',
    'astronomy': 'Search ASTRONOMY...',
    'earth-science': 'Search EARTH SCIENCE...',
    'engineering': 'Search ENGINEERING...',
    'standards': 'Search STANDARDS & RFCs...',

    // Education
    'universities': 'Search UNIVERSITIES...',
    'scholarships': 'Search SCHOLARSHIPS...',
    'online-courses': 'Search ONLINE COURSES...',
    'bootcamps': 'Search BOOTCAMPS...',
    'language-learning': 'Search LANGUAGE LEARNING...',

    // News & Media
    'news': 'Search NEWS...',
    'tech-news': 'Search TECH NEWS...',
    'science-news': 'Search SCIENCE NEWS...',
    'press-releases': 'Search PRESS RELEASES...',

    // Social & Community
    // Social Media Platforms (individual)
    'facebook': 'Search FACEBOOK...',
    'instagram': 'Search INSTAGRAM...',
    'twitter': 'Search X / TWITTER...',
    'threads': 'Search THREADS...',
    // Chat & Streaming Platforms (individual)
    'discord': 'Search DISCORD...',
    'twitch': 'Search TWITCH...',
    'telegram': 'Search TELEGRAM...',
    'slack': 'Search SLACK...',
    'matrix': 'Search MATRIX...',
    // Federated/Decentralized
    'mastodon': 'Search MASTODON...',
    'lemmy': 'Search LEMMY...',
    // Combined groups
    'social-media': 'Search ALL SOCIAL MEDIA (Facebook, Instagram, X, Threads)...',
    'chat-streaming': 'Search CHAT & STREAMING (Discord, Twitch, Telegram, Slack, Matrix)...',
    // Technical Communities
    'reddit': 'Search REDDIT...',
    'reddit-tech': 'Search REDDIT TECH...',
    'reddit-science': 'Search REDDIT SCIENCE...',
    'stack-overflow': 'Search STACK OVERFLOW...',
    'quora': 'Search QUORA...',
    'medium': 'Search MEDIUM...',
    'dev-to': 'Search DEV.TO...',
    'hashnode': 'Search HASHNODE...',

    // Design & Creative
    'ui-design': 'Search UI DESIGN...',
    'ux-design': 'Search UX DESIGN...',
    'graphic-design': 'Search GRAPHIC DESIGN...',
    'fonts': 'Search FONTS...',
    'icons': 'Search ICONS...',
    'color-palettes': 'Search COLOR PALETTES...',
    'stock-photos': 'Search STOCK PHOTOS...',
    'video-assets': 'Search VIDEO ASSETS...',
    'audio-assets': 'Search AUDIO ASSETS...',

    // Mobile Apps
    'ios-apps': 'Search IOS APPS...',
    'android-apps': 'Search ANDROID APPS...',
    'f-droid': 'Search F-DROID...',
    'apk': 'Search APK...',
    'progressive-web-apps': 'Search PWA...',

    // IoT & Hardware
    'arduino': 'Search ARDUINO...',
    'raspberry-pi': 'Search RASPBERRY PI...',
    'electronics': 'Search ELECTRONICS...',
    '3d-printing': 'Search 3D PRINTING...',
    'cnc': 'Search CNC...',
    'home-automation': 'Search HOME AUTOMATION...',

    // AI & Machine Learning
    'ml-papers': 'Search ML PAPERS...',
    'ml-models': 'Search ML MODELS...',
    'ml-datasets': 'Search ML DATASETS...',
    'llm': 'Search LLM...',
    'computer-vision': 'Search COMPUTER VISION...',
    'nlp': 'Search NLP...',
    'ai-tools': 'Search AI TOOLS...',

    // Crypto & Blockchain
    'defi': 'Search DEFI...',
    'nft': 'Search NFT...',
    'smart-contracts': 'Search SMART CONTRACTS...',
    'web3': 'Search WEB3...',
    'blockchain-explorers': 'Search BLOCKCHAIN EXPLORERS...',

    // Legal & Compliance
    'terms-of-service': 'Search TERMS OF SERVICE...',
    'privacy-policy': 'Search PRIVACY POLICY...',
    'cookies': 'Search COOKIE POLICIES...',
    'accessibility': 'Search ACCESSIBILITY...',

    // Non-Profit & Charity
    'charities': 'Search CHARITIES...',
    'volunteering': 'Search VOLUNTEERING...',
    'grants': 'Search GRANTS...',

    // Government Services
    'taxes': 'Search TAXES...',
    'licenses': 'Search LICENSES...',
    'passports': 'Search PASSPORTS...',
    'voting': 'Search VOTING...',
    'benefits': 'Search BENEFITS...',

    // Streaming Aggregators (from FMHY)
    'streaming-sites': 'Search STREAMING SITES (JustWatch, Reelgood, TMDb, FMHY)...',
    'free-streaming': 'Search FREE STREAMING (FMovies, 123Movies, Soap2Day, SolarMovie)...',
    'legal-streaming': 'Search LEGAL STREAMING (Netflix, Hulu, Disney+, HBO, Crunchyroll)...',

    // Light Novels / Web Novels
    'light-novels': 'Search LIGHT NOVELS (Wotaku, NovelCool, WuxiaWorld, RoyalRoad, ScribbleHub)...',
    'novel-downloaders': 'Search NOVEL DOWNLOADERS (LN Crawler, anime-dl, LNMTL, WebToEpub)...',

    // Pirated / Pre-installed Game Sites
    'pirated-games-index': 'Search PIRATED GAMES INDEXES (r/PiratedGames, CS.RIN, PrivateersClub)...',
    'cs-rin-ru': 'Search CS.RIN.RU (Steam cracks, tools, enhancements)...',
    'anker-games': 'Search ANKER GAMES (Pre-installed, torrent)...',
    'steamrip': 'Search STEAMRIP (Pre-installed Steam games)...',
    'astral-games': 'Search ASTRAL GAMES (Pre-installed, achievements)...',
    'gamebounty': 'Search GAMEBOUNTY (Pre-installed, achievements)...',
    'kryoto': 'Search KRYOTO (Pre-installed, launcher)...',
    'steamunderground': 'Search STEAM UNDERGROUND (Pre-installed)...',
    'gog-revived': 'Search GOG REVIVED (GOG games, torrent)...',
    'online-fix': 'Search ONLINE-FIX (Multiplayer cracks)...',
    'zei-games': 'Search ZEI GAMES (Pre-installed, multiplayer)...',
    'torrminatorr': 'Search TORRMINATORR (Forum, sign-up)...',
    'g4u': 'Search G4U (Pre-installed)...',
    'scene-cat': 'Search SCENE CAT / WAREZ-CHAN (Scene releases)...',
    'gload': 'Search GLOAD (Download, use translator)...',
    'steamgg': 'Search STEAMGG (Pre-installed)...',
    'appnetica': 'Search APPNETICA (Torrent, pre-installed, GOG)...',
    'cracked-games': 'Search CRACKED-GAMES (Download, use adblock)...',
    'elenemigos': 'Search ELENEMIGOS (Pre-installed, use translator)...',
    'arkona': 'Search ARKONA (Download)...',
    'icequeens': 'Search ICE QUEENS (Torrent, portables)...',
    'steamora': 'Search STEAMORA (Pre-installed)...',
    'triahgames': 'Search TRIAHGAMES (Pre-installed)...',
    'gamepcfull': 'Search GAMEPCFULL (Download)...',
    'thedarkgames': 'Search THE DARK GAMES (Pre-installed)...',
    'gog-archive': 'Search GOG ARCHIVE / FREE GOG PC GAMES (Torrent)...',
    'vulpes-archives': 'Search VULPES ARCHIVES (Download)...',
    'rutracker-games': 'Search RUTRACKER GAMES (Trusted uploaders)...',
    'irc-games': 'Search IRC GAMES (Download via IRC)...',
    'f2p-games': 'Search F2P GAMES (FreeToGame, Acid Play)...',
    'cs-rin-tools': 'Search CS.RIN TOOLS (Enhancements, Steam buttons)...',
    'game-search-engines': 'Search GAME SEARCH ENGINES (HizSearch, Virgil, CSE)...',
    'rom-heaven': 'Search ROM HEAVEN / CS.RIN (Clean Steam files)...'
};

/**
 * DROPDOWN OPTIONS STRUCTURE
 * Organized by optgroup for the category select
 */
export const CATEGORY_OPTIONS = [
    {
        label: '=== UNIVERSAL SEARCH ===',
        options: [
            { value: 'general', label: '📡 GENERAL SEARCH' },
            { value: 'search-any', label: '🔍 SEARCH ANYTHING' }
        ]
    },
    {
        label: '=== DOCUMENTS ===',
        options: [
            { value: 'documents', label: '📁 ALL DOCUMENTS (PDF, Word, Excel, Text)' },
            { value: 'pdf-documents', label: '📄 PDF ONLY' },
            { value: 'word-documents', label: '📝 WORD (.doc, .docx)' },
            { value: 'excel-documents', label: '📊 EXCEL (.xls, .xlsx)' },
            { value: 'ppt-documents', label: '📈 POWERPOINT (.ppt, .pptx)' },
            { value: 'text-documents', label: '📄 TEXT (.txt, .md, .rtf)' }
        ]
    },
    {
        label: '=== SOFTWARE & SYSTEMS ===',
        options: [
            { value: 'software', label: '💻 SOFTWARE DOWNLOAD' },
            { value: 'os', label: '🖥️ OPERATING SYSTEMS' },
            { value: 'programming-languages', label: '📚 PROGRAMMING LANGUAGES' }
        ]
    },
    {
        label: '=== GAMES ===',
        options: [
            { value: 'games', label: '🎮 ALL GAMES (General)' },
            { value: 'downloadable-games', label: '⬇️ DOWNLOADABLE PC GAMES' },
            { value: 'steam-games', label: '🎯 STEAM' },
            { value: 'gog-games', label: '💿 GOG (DRM-Free)' },
            { value: 'epic-games', label: '🚀 EPIC GAMES' },
            { value: 'ea-games', label: '🎮 EA APP / ORIGIN' },
            { value: 'ubisoft-games', label: '🎮 UBISOFT CONNECT' },
            { value: 'battlenet-games', label: '⚔️ BATTLE.NET' },
            { value: 'microsoft-games', label: '🪟 MICROSOFT STORE' },
            { value: 'retro-games', label: '🕹️ RETRO / EMULATION' },
            { value: 'itch-games', label: '🎨 ITCH.IO (Indie)' },
            { value: 'browser-games', label: '🌐 BROWSER GAMES' },
            { value: 'mobile-games', label: '📱 MOBILE GAMES' },
            { value: 'game-mods', label: '🔧 GAME MODS' }
        ]
    },
    {
        label: '=== PIRATED / PRE-INSTALLED GAMES (FMHY) ===',
        options: [
            { value: 'pirated-games-index', label: '🏴‍☠️ PIRATED GAMES INDEXES (r/PiratedGames, CS.RIN, PrivateersClub)' },
            { value: 'cs-rin-ru', label: '🔧 CS.RIN.RU (Steam cracks, tools, enhancements)' },
            { value: 'anker-games', label: '⚓ ANKER GAMES (Pre-installed, torrent)' },
            { value: 'steamrip', label: '🎯 STEAMRIP (Pre-installed Steam games)' },
            { value: 'astral-games', label: '🌌 ASTRAL GAMES (Pre-installed, achievements)' },
            { value: 'gamebounty', label: '💰 GAMEBOUNTY (Pre-installed, achievements)' },
            { value: 'kryoto', label: '🔮 KRYOTO (Pre-installed, launcher)' },
            { value: 'steamunderground', label: '🌑 STEAM UNDERGROUND (Pre-installed)' },
            { value: 'gog-revived', label: '💿 GOG REVIVED (GOG games, torrent)' },
            { value: 'online-fix', label: '🔧 ONLINE-FIX (Multiplayer cracks)' },
            { value: 'zei-games', label: '🎮 ZEI GAMES (Pre-installed, multiplayer)' },
            { value: 'torrminatorr', label: '🌊 TORRMINATORR (Forum, sign-up)' },
            { value: 'g4u', label: '🎮 G4U (Pre-installed)' },
            { value: 'scene-cat', label: '🏴 SCENE CAT / WAREZ-CHAN (Scene releases)' },
            { value: 'gload', label: '📥 GLOAD (Download, use translator)' },
            { value: 'steamgg', label: '🎯 STEAMGG (Pre-installed)' },
            { value: 'appnetica', label: '📦 APPNETICA (Torrent, pre-installed, GOG)' },
            { value: 'cracked-games', label: '💥 CRACKED-GAMES (Download, use adblock)' },
            { value: 'elenemigos', label: '🇲🇽 ELENEMIGOS (Pre-installed, use translator)' },
            { value: 'arkona', label: '🏰 ARKONA (Download)' },
            { value: 'icequeens', label: '❄️ ICE QUEENS (Torrent, portables)' },
            { value: 'steamora', label: '🎮 STEAMORA (Pre-installed)' },
            { value: 'triahgames', label: '🎮 TRIAHGAMES (Pre-installed)' },
            { value: 'gamepcfull', label: '💾 GAMEPCFULL (Download)' },
            { value: 'thedarkgames', label: '🌑 THE DARK GAMES (Pre-installed)' },
            { value: 'gog-archive', label: '💿 GOG ARCHIVE / FREE GOG PC GAMES (Torrent)' },
            { value: 'vulpes-archives', label: '🦊 VULPES ARCHIVES (Download)' },
            { value: 'rutracker-games', label: '🇷🇺 RUTRACKER GAMES (Trusted uploaders)' },
            { value: 'irc-games', label: '💬 IRC GAMES (Download via IRC)' },
            { value: 'f2p-games', label: '🆓 F2P GAMES (FreeToGame, Acid Play)' },
            { value: 'cs-rin-tools', label: '🔧 CS.RIN TOOLS (Enhancements, Steam buttons)' },
            { value: 'game-search-engines', label: '🔍 GAME SEARCH ENGINES (HizSearch, Virgil, CSE)' },
            { value: 'rom-heaven', label: '🕹️ ROM HEAVEN / CS.RIN (Clean Steam files)' }
        ]
    },
    {
        label: '=== ENTERTAINMENT ===',
        options: [
            { value: 'movies', label: '🎬 MOVIES' },
            { value: 'anime-movies', label: '⛩️ ANIME' },
            { value: 'tv-shows', label: '📺 TV SHOWS' },
            { value: 'music', label: '🎵 MUSIC' },
            { value: 'podcasts', label: '🎙️ PODCASTS' }
        ]
    },
    {
        label: '=== STREAMING AGGREGATORS (FMHY) ===',
        options: [
            { value: 'streaming-sites', label: '🎬 ALL STREAMING SITES (TMDb, JustWatch, Reelgood, FMHY)' },
            { value: 'free-streaming', label: '🆓 FREE STREAMING (FMovies, 123Movies, Soap2Day, SolarMovie)' },
            { value: 'legal-streaming', label: '✅ LEGAL STREAMING (Netflix, Disney+, HBO, Crunchyroll, Tubi, Pluto)' }
        ]
    },
    {
        label: '=== LIGHT NOVELS / WEB NOVELS ===',
        options: [
            { value: 'light-novels', label: '📖 LIGHT NOVELS (Wotaku, NovelCool, WuxiaWorld, RoyalRoad, ScribbleHub)' },
            { value: 'novel-downloaders', label: '⬇️ NOVEL DOWNLOADERS (LN Crawler, anime-dl, LNMTL, WebToEpub)' }
        ]
    },
    {
        label: '=== IMAGES & MEDIA ===',
        options: [
            { value: 'images', label: '🖼️ IMAGES' },
            { value: 'wallpapers', label: '📱 WALLPAPERS' },
            { value: 'videos', label: '🎥 VIDEOS' }
        ]
    },
    {
        label: '=== LEARNING ===',
        options: [
            { value: 'documentation', label: '📋 DOCUMENTATION' },
            { value: 'tutorials', label: '🎓 TUTORIALS' },
            { value: 'courses', label: '🏫 COURSES' }
        ]
    },
    {
        label: '=== SHOPPING ===',
        options: [
            { value: 'shopping', label: '🛒 SHOPPING' },
            { value: 'deals', label: '💰 DEALS' }
        ]
    },
    {
        label: '=== DEVELOPMENT HOSTS ===',
        options: [
            { value: 'github-all', label: '🐙 GITHUB (ALL)' },
            { value: 'gitlab-all', label: '🦊 GITLAB (ALL)' },
            { value: 'github-gitlab', label: '🐙🦊 GITHUB + GITLAB' },
            { value: 'code-hosts', label: '💻 ALL CODE HOSTS' },
            { value: 'bitbucket', label: '📦 BITBUCKET' },
            { value: 'sourceforge', label: '🔧 SOURCEFORGE' },
            { value: 'npm', label: '📦 NPM' },
            { value: 'pypi', label: '🐍 PYPI' },
            { value: 'maven', label: '☕ MAVEN' },
            { value: 'nuget', label: '📦 NUGET' },
            { value: 'crates', label: '🦀 CRATES.IO' },
            { value: 'pub', label: '🎯 PUB.DEV' },
            { value: 'packagist', label: '🐘 PACKAGIST' },
            { value: 'docker', label: '🐳 DOCKER HUB' },
            { value: 'github-packages', label: '📦 GH PACKAGES' },
            { value: 'github-actions', label: '⚡ GH ACTIONS' },
            { value: 'gitlab-ci', label: '🔄 GITLAB CI' },
            { value: 'rapidapi', label: '⚡ RAPIDAPI' },
            { value: 'postman', label: '📮 POSTMAN' }
        ]
    },
    {
        label: '=== TECHNICAL Q&A ===',
        options: [
            { value: 'stackoverflow', label: '📚 STACKOVERFLOW' },
            { value: 'stackexchange', label: '🔄 STACKEXCHANGE' },
            { value: 'superuser', label: '💻 SUPERUSER' },
            { value: 'serverfault', label: '🖥️ SERVERFAULT' },
            { value: 'askubuntu', label: '🐧 ASKUBUNTU' },
            { value: 'unix', label: '🐧 UNIX & LINUX' },
            { value: 'software-engineering', label: '🏗️ SOFTWARE ENG.' },
            { value: 'security-se', label: '🔒 SECURITY.SE' },
            { value: 'crypto-se', label: '🔐 CRYPTO.SE' },
            { value: 'devops', label: '⚙️ DEVOPS.SE' },
            { value: 'reddit-programming', label: '🤖 REDDIT PROGRAMMING' },
            { value: 'reddit-sysadmin', label: '🖥️ REDDIT SYSADMIN' },
            { value: 'reddit-security', label: '🔒 REDDIT SECURITY' },
            { value: 'hackernews', label: '📰 HACKER NEWS' },
            { value: 'lobste.rs', label: '🦞 LOBSTE.RS' }
        ]
    },
    {
        label: '=== SECURITY ===',
        options: [
            { value: 'cve', label: '🔴 CVE DATABASE' },
            { value: 'exploit-db', label: '💥 EXPLOIT-DB' },
            { value: 'cwe', label: '📋 CWE' },
            { value: 'capec', label: '🎯 CAPEC' },
            { value: 'owasp', label: '🛡️ OWASP' },
            { value: 'security-advisories', label: '📋 ADVISORIES' },
            { value: 'pentesting', label: '🔍 PENTESTING' },
            { value: 'bug-bounty', label: '💰 BUG BOUNTY' }
        ]
    },
    {
        label: '=== ACADEMIC & RESEARCH ===',
        options: [
            { value: 'arxiv', label: '📄 ARXIV' },
            { value: 'pubmed', label: '🏥 PUBMED' },
            { value: 'scholar', label: '🎓 GOOGLE SCHOLAR' },
            { value: 'semantic-scholar', label: '🧠 SEMANTIC SCHOLAR' },
            { value: 'ieee', label: '⚡ IEEE' },
            { value: 'acm', label: '💻 ACM' },
            { value: 'springer', label: '📚 SPRINGER' },
            { value: 'elsevier', label: '🔬 ELSEVIER' },
            { value: 'researchgate', label: '🔬 RESEARCHGATE' },
            { value: 'orcid', label: '🆔 ORCID' },
            { value: 'doi', label: '🔗 DOI' },
            { value: 'openalex', label: '📖 OPENALEX' },
            { value: 'papers-with-code', label: '💻 PAPERS W/ CODE' },
            { value: 'huggingface', label: '🤗 HUGGING FACE' },
            { value: 'kaggle', label: '🏆 KAGGLE' },
            { value: 'zenodo', label: '📦 ZENODO' },
            { value: 'figshare', label: '📊 FIGSHARE' },
            { value: 'dryad', label: '🌲 DRYAD' }
        ]
    },
    {
        label: '=== DATASETS & STATS ===',
        options: [
            { value: 'datasets', label: '📊 DATASETS' },
            { value: 'government-data', label: '🏛️ GOV DATA' },
            { value: 'world-bank', label: '🌍 WORLD BANK' },
            { value: 'un-data', label: '🇺🇳 UN DATA' },
            { value: 'who-data', label: '🏥 WHO DATA' },
            { value: 'imf-data', label: '💰 IMF DATA' },
            { value: 'oecd-data', label: '📊 OECD DATA' },
            { value: 'census', label: '🇺🇸 US CENSUS' },
            { value: 'ons', label: '🇬🇧 UK ONS' },
            { value: 'destatis', label: '🇩🇪 DESTATIS' },
            { value: 'insee', label: '🇫🇷 INSEE' },
            { value: 'istat', label: '🇮🇹 ISTAT' },
            { value: 'cbs', label: '🇳🇱 CBS' },
            { value: 'statcan', label: '🇨🇦 STATCAN' },
            { value: 'abs', label: '🇦🇺 ABS' },
            { value: 'statsnz', label: '🇳🇿 STATS NZ' },
            { value: 'ibge', label: '🇧🇷 IBGE' }
        ]
    },
    {
        label: '=== GOVERNMENT & LEGAL ===',
        options: [
            { value: 'laws', label: '⚖️ LAWS' },
            { value: 'court-cases', label: '🏛️ COURT CASES' },
            { value: 'patents', label: '📜 PATENTS' },
            { value: 'trademarks', label: '™️ TRADEMARKS' },
            { value: 'regulations', label: '📋 REGULATIONS' },
            { value: 'gdpr', label: '🛡️ GDPR' },
            { value: 'contracts', label: '📝 CONTRACTS' }
        ]
    },
    {
        label: '=== HEALTH & MEDICAL ===',
        options: [
            { value: 'pubmed', label: '🏥 PUBMED' },
            { value: 'clinical-trials', label: '🧪 CLINICAL TRIALS' },
            { value: 'cochrane', label: '📋 COCHRANE' },
            { value: 'nice', label: '🇬🇧 NICE' },
            { value: 'fda', label: '🇺🇸 FDA' },
            { value: 'ema', label: '🇪🇺 EMA' },
            { value: 'mhra', label: '🇬🇧 MHRA' },
            { value: 'health-canada', label: '🇨🇦 HEALTH CANADA' },
            { value: 'tga', label: '🇦🇺 TGA' },
            { value: 'pmda', label: '🇯🇵 PMDA' },
            { value: 'cdc', label: '🇺🇸 CDC' },
            { value: 'who', label: '🌍 WHO' },
            { value: 'nih', label: '🇺🇸 NIH' },
            { value: 'nhs', label: '🇬🇧 NHS' },
            { value: 'mayo-clinic', label: '🏥 MAYO CLINIC' },
            { value: 'webmd', label: '🌐 WEBMD' },
            { value: 'medscape', label: '🩺 MEDSCAPE' },
            { value: 'drugs', label: '💊 DRUGS' },
            { value: 'icd', label: '📋 ICD CODES' }
        ]
    },
    {
        label: '=== FINANCE & CRYPTO ===',
        options: [
            { value: 'stocks', label: '📈 STOCKS' },
            { value: 'crypto', label: '₿ CRYPTO' },
            { value: 'forex', label: '💱 FOREX' },
            { value: 'commodities', label: '🛢️ COMMODITIES' },
            { value: 'bonds', label: '🏛️ BONDS' },
            { value: 'etf', label: '📊 ETFs' },
            { value: 'mutual-funds', label: '💰 MUTUAL FUNDS' },
            { value: 'fintel', label: '🔍 FINTEL' },
            { value: 'sec-filings', label: '📋 SEC FILINGS' },
            { value: 'insider-trading', label: '🕵️ INSIDER TRADING' }
        ]
    },
    {
        label: '=== JOBS & CAREERS ===',
        options: [
            { value: 'jobs', label: '💼 JOBS' },
            { value: 'remote-jobs', label: '🏠 REMOTE JOBS' },
            { value: 'salaries', label: '💰 SALARIES' },
            { value: 'companies', label: '🏢 COMPANIES' },
            { value: 'startups', label: '🚀 STARTUPS' },
            { value: 'freelance', label: '🎨 FREELANCE' },
            { value: 'visa-jobs', label: '🛂 VISA JOBS' }
        ]
    },
    {
        label: '=== REAL ESTATE ===',
        options: [
            { value: 'real-estate', label: '🏠 REAL ESTATE' },
            { value: 'rentals', label: '🏢 RENTALS' },
            { value: 'commercial-re', label: '🏢 COMMERCIAL RE' },
            { value: 'land', label: '🌲 LAND' }
        ]
    },
    {
        label: '=== TRAVEL ===',
        options: [
            { value: 'flights', label: '✈️ FLIGHTS' },
            { value: 'hotels', label: '🏨 HOTELS' },
            { value: 'travel-guides', label: '🗺️ GUIDES' },
            { value: 'visas', label: '🛂 VISAS' },
            { value: 'trains', label: '🚂 TRAINS' },
            { value: 'cruises', label: '🚢 CRUISES' }
        ]
    },
    {
        label: '=== FOOD & RECIPES ===',
        options: [
            { value: 'recipes', label: '🍳 RECIPES' },
            { value: 'restaurants', label: '🍽️ RESTAURANTS' },
            { value: 'nutrition', label: '🥗 NUTRITION' },
            { value: 'food-safety', label: '🛡️ FOOD SAFETY' }
        ]
    },
    {
        label: '=== AUTOMOTIVE ===',
        options: [
            { value: 'cars', label: '🚗 CARS' },
            { value: 'car-parts', label: '🔧 CAR PARTS' },
            { value: 'car-repair', label: '🔧 REPAIR' },
            { value: 'ev', label: '⚡ EV' }
        ]
    },
    {
        label: '=== SCIENCE & TECH ===',
        options: [
            { value: 'physics', label: '⚛️ PHYSICS' },
            { value: 'chemistry', label: '⚗️ CHEMISTRY' },
            { value: 'biology', label: '🧬 BIOLOGY' },
            { value: 'astronomy', label: '🔭 ASTRONOMY' },
            { value: 'earth-science', label: '🌍 EARTH SCIENCE' },
            { value: 'engineering', label: '⚙️ ENGINEERING' },
            { value: 'standards', label: '📋 STANDARDS' }
        ]
    },
    {
        label: '=== EDUCATION ===',
        options: [
            { value: 'universities', label: '🎓 UNIVERSITIES' },
            { value: 'scholarships', label: '💰 SCHOLARSHIPS' },
            { value: 'online-courses', label: '📚 ONLINE COURSES' },
            { value: 'bootcamps', label: '🏕️ BOOTCAMPS' },
            { value: 'language-learning', label: '🗣️ LANGUAGES' }
        ]
    },
    {
        label: '=== NEWS & MEDIA ===',
        options: [
            { value: 'news', label: '📰 NEWS' },
            { value: 'tech-news', label: '💻 TECH NEWS' },
            { value: 'science-news', label: '🔬 SCIENCE NEWS' },
            { value: 'press-releases', label: '📢 PRESS RELEASES' }
        ]
    },
    {
        label: '=== SOCIAL & COMMUNITY ===',
        options: [
            // Social Media Platforms (individual)
            { value: 'facebook', label: '📘 FACEBOOK' },
            { value: 'instagram', label: '📷 INSTAGRAM' },
            { value: 'twitter', label: '🐦 X / TWITTER' },
            { value: 'threads', label: '🧵 THREADS' },
            { value: 'social-media', label: '📱 ALL SOCIAL MEDIA' },
            // Chat & Streaming Platforms (individual)
            { value: 'discord', label: '💬 DISCORD' },
            { value: 'twitch', label: '🎮 TWITCH' },
            { value: 'telegram', label: '✈️ TELEGRAM' },
            { value: 'slack', label: '💬 SLACK' },
            { value: 'matrix', label: '🔷 MATRIX' },
            { value: 'chat-streaming', label: '💬🎮 CHAT & STREAMING' },
            // Federated/Decentralized
            { value: 'mastodon', label: '🐘 MASTODON' },
            { value: 'lemmy', label: '🦙 LEMMY' },
            // Technical Communities
            { value: 'reddit', label: '🤖 REDDIT' },
            { value: 'reddit-tech', label: '💻 REDDIT TECH' },
            { value: 'reddit-science', label: '🔬 REDDIT SCIENCE' },
            { value: 'stack-overflow', label: '📚 STACK OVERFLOW' },
            { value: 'quora', label: '❓ QUORA' },
            { value: 'medium', label: '📝 MEDIUM' },
            { value: 'dev-to', label: '💻 DEV.TO' },
            { value: 'hashnode', label: '📝 HASHNODE' }
        ]
    },
    {
        label: '=== DESIGN & CREATIVE ===',
        options: [
            { value: 'ui-design', label: '🎨 UI DESIGN' },
            { value: 'ux-design', label: '🧠 UX DESIGN' },
            { value: 'graphic-design', label: '🖌️ GRAPHIC DESIGN' },
            { value: 'fonts', label: '🔤 FONTS' },
            { value: 'icons', label: '🎯 ICONS' },
            { value: 'color-palettes', label: '🎨 COLORS' },
            { value: 'stock-photos', label: '📸 STOCK PHOTOS' },
            { value: 'video-assets', label: '🎬 VIDEO ASSETS' },
            { value: 'audio-assets', label: '🔊 AUDIO ASSETS' }
        ]
    },
    {
        label: '=== MOBILE APPS ===',
        options: [
            { value: 'ios-apps', label: '📱 iOS APPS' },
            { value: 'android-apps', label: '🤖 ANDROID APPS' },
            { value: 'f-droid', label: '🆓 F-DROID' },
            { value: 'apk', label: '📦 APK' },
            { value: 'progressive-web-apps', label: '🌐 PWA' }
        ]
    },
    {
        label: '=== IoT & HARDWARE ===',
        options: [
            { value: 'arduino', label: '🔌 ARDUINO' },
            { value: 'raspberry-pi', label: '🥧 RASPBERRY PI' },
            { value: 'electronics', label: '⚡ ELECTRONICS' },
            { value: '3d-printing', label: '🖨️ 3D PRINTING' },
            { value: 'cnc', label: '🔧 CNC' },
            { value: 'home-automation', label: '🏠 HOME AUTO' }
        ]
    },
    {
        label: '=== AI & ML ===',
        options: [
            { value: 'ml-papers', label: '📄 ML PAPERS' },
            { value: 'ml-models', label: '🤖 ML MODELS' },
            { value: 'ml-datasets', label: '📊 ML DATASETS' },
            { value: 'llm', label: '🧠 LLM' },
            { value: 'computer-vision', label: '👁️ CV' },
            { value: 'nlp', label: '💬 NLP' },
            { value: 'ai-tools', label: '🛠️ AI TOOLS' }
        ]
    },
    {
        label: '=== CRYPTO & BLOCKCHAIN ===',
        options: [
            { value: 'defi', label: '💸 DEFI' },
            { value: 'nft', label: '🎨 NFT' },
            { value: 'smart-contracts', label: '📝 SMART CONTRACTS' },
            { value: 'web3', label: '🌐 WEB3' },
            { value: 'blockchain-explorers', label: '🔍 EXPLORERS' }
        ]
    },
    {
        label: '=== LEGAL & COMPLIANCE ===',
        options: [
            { value: 'terms-of-service', label: '📄 TOS' },
            { value: 'privacy-policy', label: '🔒 PRIVACY' },
            { value: 'cookies', label: '🍪 COOKIES' },
            { value: 'accessibility', label: '♿ ACCESSIBILITY' }
        ]
    },
    {
        label: '=== NON-PROFIT ===',
        options: [
            { value: 'charities', label: '❤️ CHARITIES' },
            { value: 'volunteering', label: '🤝 VOLUNTEERING' },
            { value: 'grants', label: '💰 GRANTS' }
        ]
    },
    {
        label: '=== GOVERNMENT SERVICES ===',
        options: [
            { value: 'taxes', label: '💰 TAXES' },
            { value: 'licenses', label: '📋 LICENSES' },
            { value: 'passports', label: '🛂 PASSPORTS' },
            { value: 'voting', label: '🗳️ VOTING' },
            { value: 'benefits', label: '💵 BENEFITS' }
        ]
    }
];

/**
 * QUICK-ACCESS CARDS STRUCTURE
 * Organized by visual accent groups
 */
export const QUICK_ACCESS_CARDS = [
    // Documents - Butter accent
    { category: 'documents', icon: '📁', title: 'ALL DOCUMENTS', accent: 'butter' },
    { category: 'pdf-documents', icon: '📄', title: 'PDF', accent: 'butter' },
    { category: 'word-documents', icon: '📝', title: 'WORD', accent: 'butter' },
    { category: 'excel-documents', icon: '📊', title: 'EXCEL', accent: 'butter' },
    { category: 'ppt-documents', icon: '📈', title: 'POWERPOINT', accent: 'butter' },
    { category: 'text-documents', icon: '📄', title: 'TEXT FILES', accent: 'butter' },

    // Software & Systems - Periwinkle accent
    { category: 'software', icon: '💻', title: 'SOFTWARE', accent: 'periwinkle' },
    { category: 'os', icon: '🖥️', title: 'OPERATING SYSTEMS', accent: 'periwinkle' },
    { category: 'programming-languages', icon: '📚', title: 'PROGRAMMING', accent: 'periwinkle' },

    // Development Hosts - Periwinkle accent
    { category: 'github-all', icon: '🐙', title: 'GITHUB', accent: 'periwinkle' },
    { category: 'gitlab-all', icon: '🦊', title: 'GITLAB', accent: 'periwinkle' },
    { category: 'github-gitlab', icon: '🐙🦊', title: 'GITHUB + GITLAB', accent: 'periwinkle' },
    { category: 'code-hosts', icon: '💻', title: 'ALL CODE HOSTS', accent: 'periwinkle' },
    { category: 'bitbucket', icon: '📦', title: 'BITBUCKET', accent: 'periwinkle' },
    { category: 'sourceforge', icon: '🔧', title: 'SOURCEFORGE', accent: 'periwinkle' },
    { category: 'npm', icon: '📦', title: 'NPM', accent: 'periwinkle' },
    { category: 'pypi', icon: '🐍', title: 'PYPI', accent: 'periwinkle' },
    { category: 'docker', icon: '🐳', title: 'DOCKER HUB', accent: 'periwinkle' },
    { category: 'github-packages', icon: '📦', title: 'GH PACKAGES', accent: 'periwinkle' },
    { category: 'github-actions', icon: '⚡', title: 'GH ACTIONS', accent: 'periwinkle' },

    // Technical Q&A - Butter accent
    { category: 'stackoverflow', icon: '📚', title: 'STACKOVERFLOW', accent: 'butter' },
    { category: 'stackexchange', icon: '🔄', title: 'STACKEXCHANGE', accent: 'butter' },
    { category: 'superuser', icon: '💻', title: 'SUPERUSER', accent: 'butter' },
    { category: 'serverfault', icon: '🖥️', title: 'SERVERFAULT', accent: 'butter' },
    { category: 'askubuntu', icon: '🐧', title: 'ASKUBUNTU', accent: 'butter' },
    { category: 'hackernews', icon: '📰', title: 'HACKER NEWS', accent: 'butter' },
    { category: 'lobste.rs', icon: '🦞', title: 'LOBSTE.RS', accent: 'butter' },

    // Security - Rose accent
    { category: 'cve', icon: '🔴', title: 'CVE DATABASE', accent: 'rose' },
    { category: 'exploit-db', icon: '💥', title: 'EXPLOIT-DB', accent: 'rose' },
    { category: 'owasp', icon: '🛡️', title: 'OWASP', accent: 'rose' },
    { category: 'bug-bounty', icon: '💰', title: 'BUG BOUNTY', accent: 'rose' },

    // Academic & Research - Periwinkle accent
    { category: 'arxiv', icon: '📄', title: 'ARXIV', accent: 'periwinkle' },
    { category: 'pubmed', icon: '🏥', title: 'PUBMED', accent: 'periwinkle' },
    { category: 'scholar', icon: '🎓', title: 'GOOGLE SCHOLAR', accent: 'periwinkle' },
    { category: 'semantic-scholar', icon: '🧠', title: 'SEMANTIC SCHOLAR', accent: 'periwinkle' },
    { category: 'ieee', icon: '⚡', title: 'IEEE', accent: 'periwinkle' },
    { category: 'acm', icon: '💻', title: 'ACM', accent: 'periwinkle' },
    { category: 'huggingface', icon: '🤗', title: 'HUGGING FACE', accent: 'periwinkle' },
    { category: 'kaggle', icon: '🏆', title: 'KAGGLE', accent: 'periwinkle' },
    { category: 'papers-with-code', icon: '💻', title: 'PAPERS W/ CODE', accent: 'periwinkle' },

    // Datasets & Stats - Butter accent
    { category: 'datasets', icon: '📊', title: 'DATASETS', accent: 'butter' },
    { category: 'government-data', icon: '🏛️', title: 'GOV DATA', accent: 'butter' },
    { category: 'world-bank', icon: '🌍', title: 'WORLD BANK', accent: 'butter' },
    { category: 'census', icon: '🇺🇸', title: 'US CENSUS', accent: 'butter' },

    // Government & Legal - Periwinkle accent
    { category: 'laws', icon: '⚖️', title: 'LAWS', accent: 'periwinkle' },
    { category: 'court-cases', icon: '🏛️', title: 'COURT CASES', accent: 'periwinkle' },
    { category: 'patents', icon: '📜', title: 'PATENTS', accent: 'periwinkle' },
    { category: 'gdpr', icon: '🛡️', title: 'GDPR', accent: 'periwinkle' },

    // Health & Medical - Rose accent
    { category: 'pubmed', icon: '🏥', title: 'PUBMED', accent: 'rose' },
    { category: 'clinical-trials', icon: '🧪', title: 'CLINICAL TRIALS', accent: 'rose' },
    { category: 'fda', icon: '🇺🇸', title: 'FDA', accent: 'rose' },
    { category: 'cdc', icon: '🇺🇸', title: 'CDC', accent: 'rose' },
    { category: 'who', icon: '🌍', title: 'WHO', accent: 'rose' },

    // Finance & Crypto - Butter accent
    { category: 'stocks', icon: '📈', title: 'STOCKS', accent: 'butter' },
    { category: 'crypto', icon: '₿', title: 'CRYPTO', accent: 'butter' },
    { category: 'sec-filings', icon: '📋', title: 'SEC FILINGS', accent: 'butter' },

    // Jobs & Careers - Mint accent
    { category: 'jobs', icon: '💼', title: 'JOBS', accent: 'mint' },
    { category: 'remote-jobs', icon: '🏠', title: 'REMOTE JOBS', accent: 'mint' },
    { category: 'salaries', icon: '💰', title: 'SALARIES', accent: 'mint' },
    { category: 'startups', icon: '🚀', title: 'STARTUPS', accent: 'mint' },

    // Real Estate - Periwinkle accent
    { category: 'real-estate', icon: '🏠', title: 'REAL ESTATE', accent: 'periwinkle' },
    { category: 'rentals', icon: '🏢', title: 'RENTALS', accent: 'periwinkle' },

    // Travel - Mint accent
    { category: 'flights', icon: '✈️', title: 'FLIGHTS', accent: 'mint' },
    { category: 'hotels', icon: '🏨', title: 'HOTELS', accent: 'mint' },
    { category: 'visas', icon: '🛂', title: 'VISAS', accent: 'mint' },

    // Food & Recipes - Rose accent
    { category: 'recipes', icon: '🍳', title: 'RECIPES', accent: 'rose' },
    { category: 'restaurants', icon: '🍽️', title: 'RESTAURANTS', accent: 'rose' },

    // Automotive - Butter accent
    { category: 'cars', icon: '🚗', title: 'CARS', accent: 'butter' },
    { category: 'ev', icon: '⚡', title: 'EV', accent: 'butter' },

    // Science & Tech - Periwinkle accent
    { category: 'physics', icon: '⚛️', title: 'PHYSICS', accent: 'periwinkle' },
    { category: 'chemistry', icon: '⚗️', title: 'CHEMISTRY', accent: 'periwinkle' },
    { category: 'biology', icon: '🧬', title: 'BIOLOGY', accent: 'periwinkle' },
    { category: 'astronomy', icon: '🔭', title: 'ASTRONOMY', accent: 'periwinkle' },

    // Education - Butter accent
    { category: 'universities', icon: '🎓', title: 'UNIVERSITIES', accent: 'butter' },
    { category: 'scholarships', icon: '💰', title: 'SCHOLARSHIPS', accent: 'butter' },
    { category: 'online-courses', icon: '📚', title: 'ONLINE COURSES', accent: 'butter' },

    // News & Media - Rose accent
    { category: 'news', icon: '📰', title: 'NEWS', accent: 'rose' },
    { category: 'tech-news', icon: '💻', title: 'TECH NEWS', accent: 'rose' },

    // Social & Community - Periwinkle accent
    // Social Media (individual + combined)
    { category: 'facebook', icon: '📘', title: 'FACEBOOK', accent: 'periwinkle' },
    { category: 'instagram', icon: '📷', title: 'INSTAGRAM', accent: 'periwinkle' },
    { category: 'twitter', icon: '🐦', title: 'X / TWITTER', accent: 'periwinkle' },
    { category: 'threads', icon: '🧵', title: 'THREADS', accent: 'periwinkle' },
    { category: 'social-media', icon: '📱', title: 'ALL SOCIAL MEDIA', accent: 'periwinkle' },
    // Chat & Streaming (individual + combined)
    { category: 'discord', icon: '💬', title: 'DISCORD', accent: 'periwinkle' },
    { category: 'twitch', icon: '🎮', title: 'TWITCH', accent: 'periwinkle' },
    { category: 'telegram', icon: '✈️', title: 'TELEGRAM', accent: 'periwinkle' },
    { category: 'slack', icon: '💬', title: 'SLACK', accent: 'periwinkle' },
    { category: 'matrix', icon: '🔷', title: 'MATRIX', accent: 'periwinkle' },
    { category: 'chat-streaming', icon: '💬🎮', title: 'CHAT & STREAMING', accent: 'periwinkle' },
    // Federated/Decentralized
    { category: 'mastodon', icon: '🐘', title: 'MASTODON', accent: 'periwinkle' },
    { category: 'lemmy', icon: '🦙', title: 'LEMMY', accent: 'periwinkle' },
    // Technical Communities
    { category: 'reddit', icon: '🤖', title: 'REDDIT', accent: 'periwinkle' },
    { category: 'reddit-tech', icon: '💻', title: 'REDDIT TECH', accent: 'periwinkle' },
    { category: 'stack-overflow', icon: '📚', title: 'STACK OVERFLOW', accent: 'periwinkle' },
    { category: 'quora', icon: '❓', title: 'QUORA', accent: 'periwinkle' },
    { category: 'medium', icon: '📝', title: 'MEDIUM', accent: 'periwinkle' },
    { category: 'dev-to', icon: '💻', title: 'DEV.TO', accent: 'periwinkle' },
    { category: 'hashnode', icon: '📝', title: 'HASHNODE', accent: 'periwinkle' },

    // Design & Creative - Rose accent
    { category: 'ui-design', icon: '🎨', title: 'UI DESIGN', accent: 'rose' },
    { category: 'ux-design', icon: '🧠', title: 'UX DESIGN', accent: 'rose' },
    { category: 'graphic-design', icon: '🖌️', title: 'GRAPHIC DESIGN', accent: 'rose' },
    { category: 'fonts', icon: '🔤', title: 'FONTS', accent: 'rose' },
    { category: 'stock-photos', icon: '📸', title: 'STOCK PHOTOS', accent: 'rose' },

    // Mobile Apps - Mint accent
    { category: 'ios-apps', icon: '📱', title: 'iOS APPS', accent: 'mint' },
    { category: 'android-apps', icon: '🤖', title: 'ANDROID APPS', accent: 'mint' },
    { category: 'f-droid', icon: '🆓', title: 'F-DROID', accent: 'mint' },

    // IoT & Hardware - Butter accent
    { category: 'arduino', icon: '🔌', title: 'ARDUINO', accent: 'butter' },
    { category: 'raspberry-pi', icon: '🥧', title: 'RASPBERRY PI', accent: 'butter' },
    { category: '3d-printing', icon: '🖨️', title: '3D PRINTING', accent: 'butter' },
    { category: 'home-automation', icon: '🏠', title: 'HOME AUTO', accent: 'butter' },

    // AI & ML - Periwinkle accent
    { category: 'ml-papers', icon: '📄', title: 'ML PAPERS', accent: 'periwinkle' },
    { category: 'ml-models', icon: '🤖', title: 'ML MODELS', accent: 'periwinkle' },
    { category: 'llm', icon: '🧠', title: 'LLM', accent: 'periwinkle' },
    { category: 'ai-tools', icon: '🛠️', title: 'AI TOOLS', accent: 'periwinkle' },

    // Crypto & Blockchain - Butter accent
    { category: 'defi', icon: '💸', title: 'DEFI', accent: 'butter' },
    { category: 'nft', icon: '🎨', title: 'NFT', accent: 'butter' },
    { category: 'web3', icon: '🌐', title: 'WEB3', accent: 'butter' },

    // Games - Mint accent
    { category: 'games', icon: '🎮', title: 'ALL GAMES', accent: 'mint' },
    { category: 'downloadable-games', icon: '⬇️', title: 'DOWNLOADABLE GAMES', accent: 'mint' },
    { category: 'steam-games', icon: '🎯', title: 'STEAM', accent: 'mint' },
    { category: 'gog-games', icon: '💿', title: 'GOG', accent: 'mint' },
    { category: 'epic-games', icon: '🚀', title: 'EPIC', accent: 'mint' },
    { category: 'ea-games', icon: '🎮', title: 'EA APP', accent: 'mint' },
    { category: 'ubisoft-games', icon: '🎮', title: 'UBISOFT', accent: 'mint' },
    { category: 'battlenet-games', icon: '⚔️', title: 'BATTLE.NET', accent: 'mint' },
    { category: 'retro-games', icon: '🕹️', title: 'RETRO', accent: 'mint' },
    { category: 'itch-games', icon: '🎨', title: 'ITCH.IO', accent: 'mint' },
    { category: 'browser-games', icon: '🌐', title: 'BROWSER GAMES', accent: 'mint' },
    { category: 'game-mods', icon: '🔧', title: 'GAME MODS', accent: 'mint' },

    // Entertainment - Rose accent
    { category: 'movies', icon: '🎬', title: 'MOVIES', accent: 'rose' },
    { category: 'anime-movies', icon: '⛩️', title: 'ANIME', accent: 'rose' },
    { category: 'tv-shows', icon: '📺', title: 'TV SHOWS', accent: 'rose' },
    { category: 'music', icon: '🎵', title: 'MUSIC', accent: 'rose' },
    { category: 'podcasts', icon: '🎙️', title: 'PODCASTS', accent: 'rose' },

    // Images & Media - Periwinkle accent
    { category: 'images', icon: '🖼️', title: 'IMAGES', accent: 'periwinkle' },
    { category: 'wallpapers', icon: '📱', title: 'WALLPAPERS', accent: 'periwinkle' },
    { category: 'videos', icon: '🎥', title: 'VIDEOS', accent: 'periwinkle' },

    // Learning - Butter accent
    { category: 'documentation', icon: '📋', title: 'DOCUMENTATION', accent: 'butter' },
    { category: 'tutorials', icon: '🎓', title: 'TUTORIALS', accent: 'butter' },
    { category: 'courses', icon: '🏫', title: 'COURSES', accent: 'butter' },

    // Shopping - Mint accent
    { category: 'shopping', icon: '🛒', title: 'SHOPPING', accent: 'mint' },
    { category: 'deals', icon: '💰', title: 'DEALS', accent: 'mint' },

    // Utility - Mint accent
    { category: 'general', icon: '📡', title: 'GENERAL', accent: 'mint' }
];

/**
 * KEYBOARD SHORTCUTS CONFIG
 */
export const KEYBOARD_SHORTCUTS = [
    { key: 'F1', action: 'Help dialog' },
    { key: '?', action: 'Help dialog' },
    { key: 'Ctrl+H', action: 'Help dialog' },
    { key: 'Ctrl+G', action: 'Quick go to Games' },
    { key: 'Ctrl+M', action: 'Quick go to Movies' },
    { key: 'Ctrl+S', action: 'Submit search' },
    { key: 'Escape', action: 'Close dialog' }
];

/**
 * HELP DIALOG CONTENT
 */
export const HELP_CONTENT = {
    shortcuts: [
        'F1 - This help dialog',
        'Ctrl+G - Quick go to Games',
        'Ctrl+M - Quick go to Movies',
        'Ctrl+S - Submit search immediately',
        'ESC - Close dialog'
    ],
    categories: [
        '📡 GENERAL - Universal search',
        '💻 SOFTWARE/OS - Programs & operating systems',
        '🎮 GAMES - All game platforms (Steam, GOG, Epic, Retro, Itch.io)',
        '🎬 MOVIES/TV - Films and series',
        '🖼️ IMAGES/WALLPAPERS - Visual content',
        '📋 DOCUMENTATION - Technical docs & manuals',
        '🎵 MUSIC - Audio files & streaming',
        '📁 DOCUMENTS - PDF, Word, Excel, PowerPoint, Text',
        '🐙 DEV HOSTS - GitHub, GitLab, Bitbucket, SourceForge, NPM, PyPI, Docker',
        '📚 TECH Q&A - StackOverflow, StackExchange, Reddit, HN, Lobste.rs',
        '🔒 SECURITY - CVE, Exploit-DB, OWASP, Bug Bounty, Pentesting',
        '📄 ACADEMIC - arXiv, PubMed, Scholar, IEEE, ACM, HuggingFace, Kaggle',
        '📊 DATASETS - Gov portals, World Bank, UN, Census, OECD',
        '⚖️ GOV/LEGAL - Laws, Cases, Patents, GDPR, Contracts',
        '🏥 HEALTH - PubMed, FDA, CDC, WHO, Clinical Trials',
        '📈 FINANCE - Stocks, Crypto, Forex, SEC Filings',
        '💼 JOBS - Jobs, Remote, Salaries, Startups, Freelance',
        '🏠 REAL ESTATE - Property, Rentals, Commercial, Land',
        '✈️ TRAVEL - Flights, Hotels, Visas, Trains, Cruises',
        '🍳 FOOD - Recipes, Restaurants, Nutrition',
        '🚗 AUTOMOTIVE - Cars, Parts, EV, Repair',
        '🔬 SCIENCE - Physics, Chemistry, Biology, Astronomy',
        '🎓 EDUCATION - Universities, Scholarships, Courses, Bootcamps',
        '📰 NEWS - General, Tech, Science, Press Releases',
        '🤖 SOCIAL - Reddit, Discord, Mastodon, Medium, Dev.to',
        '🎨 DESIGN - UI/UX, Graphic, Fonts, Icons, Stock Photos',
        '📱 MOBILE - iOS, Android, F-Droid, PWA',
        '🔌 IOT/HARDWARE - Arduino, Pi, 3D Print, Home Auto',
        '🤖 AI/ML - Papers, Models, LLM, CV, NLP, Tools',
        '₿ CRYPTO - DeFi, NFT, Smart Contracts, Web3, Explorers',
        '📄 LEGAL - TOS, Privacy, Cookies, Accessibility',
        '❤️ NON-PROFIT - Charities, Volunteering, Grants',
        '🏛️ GOV SERVICES - Taxes, Licenses, Passports, Voting, Benefits'
    ],
    notes: [
        '• Use specific search terms for best results',
        '• All searches redirect to Google Specialized Results (udm=14)',
        '• No AI processes your data - direct Google search with advanced operators'
    ]
};

// Default export for convenience
export default {
    CATEGORY_QUERIES,
    CATEGORY_PLACEHOLDERS,
    CATEGORY_OPTIONS,
    QUICK_ACCESS_CARDS,
    KEYBOARD_SHORTCUTS,
    HELP_CONTENT
};