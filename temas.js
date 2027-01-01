/* Contenido de la landing, un bloque por tema.
 *
 * La URL decide cual se muestra:  /pdf/?tema=order-blocks
 * Si el parametro falta o no existe, se usa TEMA_POR_DEFECTO.
 *
 * Para publicar un tema nuevo:
 *   1. copiar las 4 tarjetas a  assets/<slug>/x_card1..4.jpg
 *   2. agregar el bloque aca abajo
 *   3. agregar la fila del slug en la hoja de Google Sheets (ver docs/)
 * No hay que tocar index.html.
 *
 * Campos:
 *   titulo      dos lineas; la segunda va en teal (es el <span class="ac">)
 *   gancho      la frase de la tarjeta 1, lo primero que lee quien llega
 *   subgancho   una o dos lineas que rematan el gancho
 *   paginas     numero de paginas del PDF   -> tiene que coincidir con la tarjeta 4
 *   figuras     numero de figuras del PDF   -> idem
 *   puntos      los bullets de la tarjeta 4, tal cual
 *   indice      los capitulos del PDF, en japones y en orden
 */

const TEMA_POR_DEFECTO = 'order-blocks';

const TEMAS = {

  'order-blocks': {
    titulo: ['オーダーブロック', '完全ガイド'],
    gancho: 'ベアリッシュ・オーダーブロックは「陽線」です。',
    subgancho: '陰線で描いていたなら、それは間違いです。名前は色ではなく、価格を送る方向で決まります。',
    paginas: 32,
    figuras: 26,
    puntos: [
      '4つの価格レベルと、その使い分け',
      '<span class="en">EUR/JPY</span> 月足で、成功例も失敗例も',
      'よくある誤解を、7項目の表で整理',
    ],
    indice: [
      'オーダーブロックとは何か',
      '状況判断がすべて',
      'サポート／レジスタンスとして機能する OB',
      '4つの重要価格レベル',
      '実践 ― <span class="en">EUR/JPY</span> 月足の分析',
      'よくある誤解と注意点',
      'リスク管理とメンタル',
      'ICT は「手法」ではなく「概念」',
    ],
  },

  'cisd-mss': {
    titulo: ['CISD と MSS', '完全ガイド'],
    gancho: '「直近の高値を抜けた」＝ MSS ではない。',
    subgancho: 'ICT で最も多い誤解のひとつ。形が揃っていても、状況が伴わなければ MSS ではありません。',
    paginas: 34,
    figuras: 26,
    puntos: [
      'MSS と CISD の違いを、最後まで',
      '月足で裏を取り、下位足で確かめる手順',
      'エントリーまでを一本の流れで',
    ],
    indice: [
      'マーケットストラクチャーを読む',
      'MSS ― <span class="en">Market Structure Shift</span>',
      '抜けただけでは MSS ではない',
      '月足で裏を取る',
      '<span class="en">Change in State of Delivery</span>',
      'CISD と MSS はどう違うのか',
      '日足での実践',
      '下位足で確かめる',
      'エントリーまで',
      'ナラティブがすべて',
    ],
  },

  'breaker-block': {
    titulo: ['ブレイカーブロック', '完全ガイド'],
    gancho: 'ブレイカーブロックは「失敗したオーダーブロック」ではありません。',
    subgancho: '形が同じでも、状況が伴わなければブレイカーブロックではありません。',
    paginas: 51,
    figuras: 48,
    puntos: [
      'キーレベル・ターゲット・反転 ― 成立の三条件',
      '<span class="en">USD/JPY</span> とゴールド ― 実チャートの2ケース',
      '動画の内容を、テーマ別に再構成',
    ],
    indice: [
      '「失敗したオーダーブロック」ではない',
      'キーレベルとは何か',
      'ターゲットを把握する',
      '反転はキーレベルで起きる',
      'ブレイカーブロックの正体',
      '引き方',
      'エントリーと損切り',
      'ケース① <span class="en">USD/JPY</span>',
      'ケース② ゴールド',
      '大きな反転と、方向の中の「つなぎ」',
      'ブレイカーブロックの中を分ける',
      'ターゲットが左にないとき',
      '<span class="en">Reclaimed Block</span> と <span class="en">Time Distortion</span>',
    ],
  },

  'usdcad-1': {
    titulo: ['USD/CAD の分析', '事例研究 パート1'],
    gancho: 'チャートを開いて最初に探すのは、エントリーではない。',
    subgancho: 'ICT トレーダーが真っ先に探すのは、目立っているリクイディティ。どこへ向かっているのか分からなければ、何も使えません。',
    paginas: 41,
    figuras: 43,
    puntos: [
      '月足のレンジと 50% から組み立てる',
      '三つのキーレベルが重なるところ',
      '<span class="en">Propulsion Block</span> と <span class="en">Inversion FVG</span>',
    ],
    indice: [
      'この分析の見方',
      '月足 ― レンジと 50%',
      '三つのキーレベルが重なるところ',
      'まだ教えていなかった話',
      'コンソリデーションを四つに分ける',
      'オーダーブロックの見分け方',
      '週足 ― <span class="en">Propulsion Block</span>',
      '「過去のチャートばかりだ」と言われて',
      '日足 ― <span class="en">Breaker Block</span>',
      '<span class="en">Inversion Fair Value Gap</span>',
      '来週に何を期待するか',
      '<span class="en">CRT</span> について',
      '<span class="en">Implied Fair Value Gap</span>',
    ],
  },

  'usdcad-2': {
    titulo: ['USD/CAD の分析', '事例研究 パート2'],
    gancho: '「売り手が強いから下がった」わけではない。',
    subgancho: 'そこに Sellside Liquidity とオーダーブロックがあったから、アルゴリズムがそこで反応した。買い手と売り手は、関係ありません。',
    paginas: 37,
    figuras: 40,
    puntos: [
      '4時間足で組み立てる一つのトレード',
      'ロンドンキルゾンの騙しと、手を止める場所',
      '金曜日の <span class="en">OTE</span> と、どこまで上がるかの計算',
    ],
    indice: [
      'パート1の続き',
      '4時間足 ― <span class="en">Inversion FVG</span> の正しい使い方',
      '4時間足で組み立てる一つのトレード',
      '1時間足 ― 上位足のレベルは消さない',
      'アルゴリズムの一日',
      '水曜日 ― 15分足のトレード',
      'ロンドンクローズで手を止める',
      '木曜日 ― ロンドンキルゾンの騙し',
      'キルゾンの高値と安値はターゲットになる',
      'ディーリングレンジを四つに分ける',
      '金曜日 ― <span class="en">OTE</span>',
      'どこまで上がるのかを計算する',
    ],
  },

  'eurusd-intermedio': {
    titulo: ['EURUSD の分析', '事例研究 ― 中級レベル'],
    gancho: 'ICT で一番重要なのは、オーダーブロックでも Fair Value Gap でもない。',
    subgancho: '一番重要なのは、時間。値動きが、何時に、何をやっているのか。それが分からなければ、いくら PD Array を勉強しても使えません。',
    paginas: 53,
    figuras: 51,
    puntos: [
      '3ヶ月足から1分足まで ― 一本のトレードになるまでの全部',
      '<span class="en">Daily Power of 3</span>・<span class="en">Time & Price</span>・プロジェクション',
      '同じトレードで、損切りをどこに置くか ― リスクリワードの違い',
    ],
    indice: [
      'この分析の見方',
      '3ヶ月足 ― 大きなリクイディティと <span class="en">Change in the State of Delivery</span>',
      '月足 ― オーダーブロックが重なるところ',
      '週足 ― わざと作られたリクイディティ',
      '日足 ― 週末に立てる二つのシナリオ',
      '4時間足 ― <span class="en">Week Open</span> と、重要になる <span class="en">Fair Value Gap</span>',
      '5分足 ― <span class="en">Midnight Open</span> からの一日',
      '<span class="en">Daily Power of 3</span> と <span class="en">Daily Profile</span>',
      '<span class="en">Time & Price</span> ― 一番重要なのは、時間',
      '15分足 ― オーダーブロックと <span class="en">Change in the State of Delivery</span>',
      'プロジェクション ― ブレイカーブロックと <span class="en">Midnight Opening Range</span>',
      '5分足 ― <span class="en">Balanced Price Range</span> と <span class="en">Breakaway Gap</span>',
      '1分足 ― 損切りは、理論ではなく現実で',
    ],
  },

  'time-and-price': {
    titulo: ['Time & Price', 'Power of 3 完全ガイド'],
    gancho: '「プレミアムからディスカウントに戻る」― その形だけでは無意味。',
    subgancho: 'こうなりそうで、ならないとき、だいたい時間が関わっていません。何時に、何曜日に、どのセッションで。',
    paginas: 53,
    figuras: 53,
    puntos: [
      '一日を三つのキルゾンで読む ― <span class="en">Accumulation</span>／<span class="en">Manipulation</span>／<span class="en">Distribution</span>',
      '図解21点で仕組みを、実チャート32点で一つのトレードに',
      '<span class="en">Midnight Open</span>・<span class="en">Daily Power of 3</span>・<span class="en">Balanced Price Range</span>',
    ],
    indice: [
      'この動画の狙い ― <span class="en">Time & Price</span> を <span class="en">Power of 3</span> で合わせる',
      'プライス ― リクイディティから、リクイディティへ',
      '直接には行かない ― 燃料はリクイディティ',
      'レンジ ― プレミアムから、ディスカウントへ',
      'タイム ― 時間がないと、値動きは無意味',
      '実チャート ― 日足と週足、反転しているかどうか',
      '4時間足 ― 一つ目と二つ目の反転の印',
      '<span class="en">Balanced Price Range</span> ― 戻るなら、どこまで',
      '1時間足と15分足 ― レンジを取り直す',
      '15分足 ― <span class="en">Time & Price</span>、そしてブレイカーブロック',
      '1分足 ― スキャルピング',
      '一日の最高値 ― ブレイカーブロックと <span class="en">London Protraction</span>',
    ],
  },

  'gold-order-block': {
    titulo: ['GOLD の分析', '事例研究 ― オーダーブロックの使い方'],
    gancho: 'オーダーブロックに到着した。でも、まだエントリーしない。',
    subgancho: 'リスクリワードは？　そして、今は何時？　待つのは、トレーダーの一つのスキルです。',
    paginas: 35,
    figuras: 28,
    puntos: [
      '週足から15分足まで ― 受講生の一つのトレードを、最初から最後まで',
      'オーダーブロック・<span class="en">Power of 3</span>・ブレイカーブロック・<span class="en">Rejection Block</span>',
      'デモアカウント ― スキル、それからメンタル',
    ],
    indice: [
      'この動画の狙い ― 一人の受講生のトレード',
      '週足 ― まず、レンジを見つける',
      'コンソリデーション ― 25%、50%、25%',
      '日足 ― 上に行こうとしているか',
      '4時間足 ― オーダーブロックは、まだ機能しているか',
      '待つ ― トレーダーの一つのスキル',
      '1時間足 ― どこまで戻るか',
      '<span class="en">Power of 3</span> ― 貯めて、騙して、本当の動き',
      '反転の確認 ― ブレイカーブロック',
      'どこでエントリーできたか',
      'デモアカウント ― スキル、それからメンタル',
    ],
  },

  'price-delivery': {
    titulo: ['アルゴリズムによる価格配信', '完全ガイド'],
    gancho: '値動きを作っているのは、売りと買いではない。',
    subgancho: '価格を上に、下に送っているのは、アルゴリズム。そして、やることは二つだけです。',
    paginas: 44,
    figuras: 48,
    puntos: [
      'ゴールドの12ヶ月足から日足まで ― 2017年から2025年までを一本ずつ',
      '<span class="en">IRL</span> → <span class="en">ERL</span>・<span class="en">Inversion FVG</span>・ブレイカーブロック・<span class="en">Balanced Price Range</span>',
      '予想が外れた月も、そのまま載せています',
    ],
    indice: [
      '値動きを作っているのは、何か',
      '2017年 ― レンジと、二つの <span class="en">PD Array</span>',
      '2018年と 2019年 ― どこで止まったかを見る',
      '2020年 ― 抜けたレジスタンスは、サポートになる',
      '2021年 ― 一つのやることが終わったら、戻る',
      '2022年 ― <span class="en">Internal Range Liquidity</span> から <span class="en">External Range Liquidity</span> へ',
      '2022年の底 ― 週足で、反転を読む',
      '2023年 ― 次の <span class="en">PD Array</span>、そしてレンジ',
      '<span class="en">Three Drives</span> と <span class="en">Balanced Price Range</span>',
      'どこまで上がるか ― ブレイカーブロックのプロジェクション',
      '2024年の一本を、始まる前に考える',
      '月足 ― 左側に何もないとき',
      '週足 ― コンソリデーションの中の印',
      '日足 ― 一日ずつ、予想する',
      'まとめ',
    ],
  },

  'silver-bullet': {
    titulo: ['Silver Bullet', '完全ガイド'],
    gancho: 'Silver Bullet で一番大事なのは、形ではない。',
    subgancho: '一番大事なのは、時間。でも、時間だけでも足りません。どこへ向かっているかが分かってから、使う。',
    paginas: 46,
    figuras: 49,
    puntos: [
      '時間、エントリー、損切り、利益確定 ― 動画4本分を一冊に',
      '実際のチャートで読む ― <span class="en">EURAUD</span>・ゴールド・<span class="en">GBPCAD</span>・<span class="en">USDCAD</span>',
      'ニューヨーク時間と日本時間の対応表つき',
    ],
    indice: [
      '<span class="en">Silver Bullet</span> とは、何か',
      '時間 ― いつ現れるのか',
      'どこへ向かっている時に使うのか',
      'エントリー、損切り、利益確定',
      '例1 <span class="en">EURAUD</span> ― ナラティブを読む',
      '例1 <span class="en">EURAUD</span> ― 二日続けて、3時から4時',
      '例2 ゴールド ― 左側に何もない',
      '例2 ゴールド ― 火曜日の朝までに、何があったか',
      '例2 ゴールド ― 見逃しても、まだある',
      '例3 <span class="en">GBPCAD</span> ― ターゲットを並べる',
      '例3 <span class="en">GBPCAD</span> ― 上がる根拠を、集める',
      '例3 <span class="en">GBPCAD</span> ― どこで利益を取るか',
      '例4 <span class="en">USDCAD</span> ― 3ヶ月足まで見る',
      '例4 <span class="en">USDCAD</span> ― 左側が、逆に使われる',
      '例4 <span class="en">USDCAD</span> ― 10月31日、<span class="en">OTE</span> と重なる',
      '例4 <span class="en">USDCAD</span> ― 11月1日、わざと残された罠',
      'まとめ',
    ],
  },

  'midnight-opening-range': {
    titulo: ['Midnight Opening Range', '完全ガイド'],
    gancho: 'ニューヨーク時間 0時から30分は、まだエントリーしない。',
    subgancho: 'その30分のレンジが、どこまで行くかを教えてくれる。ただし、使えるのは週に2回か3回。',
    paginas: 27,
    figuras: 32,
    puntos: [
      'ゴールドの一日を、最初から最後まで ― 1分足・5分足・15分足',
      '<span class="en">First Presentation FVG</span>・<span class="en">Inversion FVG</span>・<span class="en">New York Opening Range</span>',
      'ニューヨーク時間と日本時間の対応表つき',
    ],
    indice: [
      '始まる前に ― この日は、どこへ向かっているのか',
      '<span class="en">Midnight Opening Range</span> ― 最初の 30分',
      'フィボナッチで、先のレベルを出す',
      '-1.5 で、反応した',
      '失敗した <span class="en">Fair Value Gap</span> ― 一つ目のトレード',
      '<span class="en">First Presentation FVG</span> ― 最初に現れた一つ',
      '7時 ― ニューヨークが始まる',
      '5分足で見る ― なぜ、そこで反応したのか',
      '残された <span class="en">Fair Value Gap</span> が、答えを決める',
      '二つ目のトレード ― 2分で、終わった',
      '15分足 ― 次は、どこで止まるか',
      'どこまで伸びるか ― 二つのレンジを合わせる',
      'もう一つのチャンスと、一日の終わり',
      'まとめ',
    ],
  },

  'order-block-x': {
    titulo: ['オーダーブロック X解説', '完全ガイド'],
    gancho: '同じ形なのに、これはオーダーブロックではない。',
    subgancho: '形で探すと、間違える。先に見るのは、どこへ向かっているか。',
    paginas: 33,
    figuras: 36,
    puntos: [
      'ユーロドルとドル円 ― 6ヶ月足から 5分足まで',
      '同じ形でも、オーダーブロックになるものと、ならないもの',
      '<span class="en">Mean Threshold</span>・<span class="en">Reclaimed Block</span>・<span class="en">Immediate Rebalance</span>',
    ],
    indice: [
      'はじめに ― オーダーブロックには、二つの顔がある',
      '価格配信「状況」の変更 ― この言葉の、本当の意味',
      'ユーロドル ― まず、上位足の状況',
      '一時的な変更 ― ブリッシュ・オーダーブロック',
      '状況が、本当に変わった ― ベアリッシュ・オーダーブロック',
      '同じ形。でも、オーダーブロックではない',
      'PD Array から PD Array へ ― 下がりながら、増えていく',
      '「使われていない」オーダーブロックを、下位足で見る',
      'もう一つの顔 ― 「最後の一本」という定義',
      'ドル円、6ヶ月足と月足 ― どこまで戻るのか',
      'ターゲットの先と、レンジの中のレンジ',
      '到着した後 ― 方向性は、変わるのか',
      '月足から、4時間足まで ― チャンスは何回もある',
      'まとめ ― 探す順番',
    ],
  },

};
