import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    # Set 16:9 widescreen dimensions
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Color Palette Definition
    DARK_BG = RGBColor(15, 23, 42)       # #0F172A - Slate 900
    CARD_BG = RGBColor(30, 41, 59)       # #1E293B - Slate 800
    ACCENT_BLUE = RGBColor(59, 130, 246)  # #3B82F6 - Blue 500
    ACCENT_TEAL = RGBColor(20, 184, 166) # #14B8A6 - Teal 500
    ACCENT_GOLD = RGBColor(245, 158, 11) # #F59E0B - Amber 500
    TEXT_WHITE = RGBColor(248, 250, 252) # #F8FAFC
    TEXT_MUTED = RGBColor(148, 163, 184)# #94A3B8
    TEXT_DARK = RGBColor(15, 23, 42)

    def add_bg(slide, color=DARK_BG):
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
        bg.fill.solid()
        bg.fill.fore_color.rgb = color
        bg.line.color.rgb = color
        return bg

    def add_header(slide, title_text, category_tag="NCERT PHYSICS GRADE 11 • CHAPTER 8"):
        # Header category tag
        tag_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.7), Inches(0.4))
        tf_tag = tag_box.text_frame
        tf_tag.word_wrap = True
        p_tag = tf_tag.paragraphs[0]
        p_tag.text = category_tag.upper()
        p_tag.font.size = Pt(10)
        p_tag.font.bold = True
        p_tag.font.color.rgb = ACCENT_TEAL
        p_tag.font.name = 'Segoe UI'

        # Main Title
        title_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.7), Inches(11.7), Inches(0.8))
        tf_title = title_box.text_frame
        tf_title.word_wrap = True
        p_title = tf_title.paragraphs[0]
        p_title.text = title_text
        p_title.font.size = Pt(24)
        p_title.font.bold = True
        p_title.font.color.rgb = TEXT_WHITE
        p_title.font.name = 'Segoe UI'

    # -------------------------------------------------------------
    # SLIDE 1: Title Slide
    # -------------------------------------------------------------
    slide1 = prs.slides.add_slide(blank_layout)
    add_bg(slide1, DARK_BG)

    # Decorative Card shape
    card1 = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.5), Inches(1.5), Inches(10.333), Inches(4.5))
    card1.fill.solid()
    card1.fill.fore_color.rgb = CARD_BG
    card1.line.color.rgb = ACCENT_BLUE
    card1.line.width = Pt(2)

    tb1 = slide1.shapes.add_textbox(Inches(2.0), Inches(2.2), Inches(9.333), Inches(3.0))
    tf1 = tb1.text_frame
    tf1.word_wrap = True

    p1 = tf1.paragraphs[0]
    p1.text = "CHAPTER 8"
    p1.font.size = Pt(14)
    p1.font.bold = True
    p1.font.color.rgb = ACCENT_GOLD
    p1.font.name = 'Segoe UI'

    p2 = tf1.add_paragraph()
    p2.text = "Mechanical Properties of Solids"
    p2.font.size = Pt(36)
    p2.font.bold = True
    p2.font.color.rgb = TEXT_WHITE
    p2.font.name = 'Segoe UI'

    p3 = tf1.add_paragraph()
    p3.text = "Interactive Learning & Visual Master Guide • NCERT Physics"
    p3.font.size = Pt(16)
    p3.font.color.rgb = TEXT_MUTED
    p3.font.name = 'Segoe UI'

    # -------------------------------------------------------------
    # SLIDE 2: Chapter Roadmap & 5W1H Overview
    # -------------------------------------------------------------
    slide2 = prs.slides.add_slide(blank_layout)
    add_bg(slide2)
    add_header(slide2, "Chapter Roadmap & Core Learning Pillars")

    pillars = [
        ("8.1 Intro", "Elasticity vs Plasticity & Deforming forces.", ACCENT_BLUE),
        ("8.2 Stress/Strain", "Restoring force & fractional changes.", ACCENT_TEAL),
        ("8.3 Hooke's Law", "Linear elasticity & modulus constant.", ACCENT_GOLD),
        ("8.4 Stress-Strain Curve", "Yield point, UTS, fracture & elastomers.", ACCENT_BLUE),
        ("8.5 Elastic Moduli", "Young's (Y), Shear (G), Bulk (B), Poisson's.", ACCENT_TEAL),
        ("8.6 Applications", "Crane ropes, I-beams & mountain heights.", ACCENT_GOLD),
    ]

    for i, (title, desc, color) in enumerate(pillars):
        row = i // 3
        col = i % 3
        x = Inches(0.8 + col * 3.9)
        y = Inches(1.8 + row * 2.5)

        card = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, y, Inches(3.6), Inches(2.2))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = color
        card.line.width = Pt(1.5)

        tb = slide2.shapes.add_textbox(x + Inches(0.2), y + Inches(0.2), Inches(3.2), Inches(1.8))
        tf = tb.text_frame
        tf.word_wrap = True

        p1 = tf.paragraphs[0]
        p1.text = title
        p1.font.size = Pt(18)
        p1.font.bold = True
        p1.font.color.rgb = color
        p1.font.name = 'Segoe UI'

        p2 = tf.add_paragraph()
        p2.text = desc
        p2.font.size = Pt(13)
        p2.font.color.rgb = TEXT_WHITE
        p2.font.name = 'Segoe UI'

    # -------------------------------------------------------------
    # SLIDE 3: Section 8.1 - Introduction (Elasticity vs Plasticity)
    # -------------------------------------------------------------
    slide3 = prs.slides.add_slide(blank_layout)
    add_bg(slide3)
    add_header(slide3, "8.1 Introduction: Deformable Solids & Elasticity")

    # Card Left: Elasticity
    c_left = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    c_left.fill.solid()
    c_left.fill.fore_color.rgb = CARD_BG
    c_left.line.color.rgb = ACCENT_BLUE

    tb_l = slide3.shapes.add_textbox(Inches(1.1), Inches(2.0), Inches(5.0), Inches(4.4))
    tf_l = tb_l.text_frame
    tf_l.word_wrap = True

    p = tf_l.paragraphs[0]
    p.text = "Elasticity"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = ACCENT_BLUE

    bullets_l = [
        "Solid bodies are NOT perfectly rigid; they deform under applied load.",
        "Elasticity is the property by which a body regains its original shape/size when deforming force is removed.",
        "Interatomic forces act like tiny internal springs pulling atoms back.",
        "Crucial in structural engineering (bridges, buildings, automobiles)."
    ]
    for b in bullets_l:
        bp = tf_l.add_paragraph()
        bp.text = "• " + b
        bp.font.size = Pt(13)
        bp.font.color.rgb = TEXT_WHITE

    # Card Right: Plasticity
    c_right = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.9), Inches(1.8), Inches(5.6), Inches(4.8))
    c_right.fill.solid()
    c_right.fill.fore_color.rgb = CARD_BG
    c_right.line.color.rgb = ACCENT_GOLD

    tb_r = slide3.shapes.add_textbox(Inches(7.2), Inches(2.0), Inches(5.0), Inches(4.4))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    p = tf_r.paragraphs[0]
    p.text = "Plasticity"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = ACCENT_GOLD

    bullets_r = [
        "Substances such as putty and mud undergo permanent deformation.",
        "They show no restoring tendency after deforming force is removed.",
        "Plastic deformation occurs when forces exceed the material's elastic limit.",
        "Essential understanding for metal shaping, forging and manufacturing."
    ]
    for b in bullets_r:
        bp = tf_r.add_paragraph()
        bp.text = "• " + b
        bp.font.size = Pt(13)
        bp.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 4: Section 8.2 - Stress and Strain
    # -------------------------------------------------------------
    slide4 = prs.slides.add_slide(blank_layout)
    add_bg(slide4)
    add_header(slide4, "8.2 Stress and Strain: Definitions & Types")

    stress_types = [
        ("Longitudinal Stress", "Tensile or Compressive\nFormula: Stress = F / A\nSI Unit: N m⁻² or Pascal (Pa)", ACCENT_BLUE),
        ("Shearing Stress", "Tangential Force / Area\nShearing Strain: θ = Δx / L\nCauses shape change without volume change", ACCENT_TEAL),
        ("Hydraulic Stress", "Uniform Fluid Pressure (p)\nVolume Strain: ΔV / V\nCompresses body uniformly in all directions", ACCENT_GOLD)
    ]

    for i, (title, text, col) in enumerate(stress_types):
        x = Inches(0.8 + i * 3.9)
        y = Inches(1.8)

        card = slide4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, y, Inches(3.6), Inches(4.8))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = col
        card.line.width = Pt(2)

        tb = slide4.shapes.add_textbox(x + Inches(0.2), y + Inches(0.3), Inches(3.2), Inches(4.2))
        tf = tb.text_frame
        tf.word_wrap = True

        p1 = tf.paragraphs[0]
        p1.text = title
        p1.font.size = Pt(18)
        p1.font.bold = True
        p1.font.color.rgb = col

        p2 = tf.add_paragraph()
        p2.text = text
        p2.font.size = Pt(13)
        p2.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 5: Section 8.3 - Hooke's Law
    # -------------------------------------------------------------
    slide5 = prs.slides.add_slide(blank_layout)
    add_bg(slide5)
    add_header(slide5, "8.3 Hooke's Law & Modulus of Elasticity")

    c5 = slide5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.5), Inches(1.8), Inches(10.333), Inches(4.8))
    c5.fill.solid()
    c5.fill.fore_color.rgb = CARD_BG
    c5.line.color.rgb = ACCENT_TEAL

    tb5 = slide5.shapes.add_textbox(Inches(1.9), Inches(2.1), Inches(9.5), Inches(4.2))
    tf5 = tb5.text_frame
    tf5.word_wrap = True

    p = tf5.paragraphs[0]
    p.text = "Hooke's Law: For small deformations, Stress ∝ Strain"
    p.font.size = Pt(22)
    p.font.bold = True
    p.font.color.rgb = ACCENT_TEAL

    bullets5 = [
        "Formula: Stress = k × Strain, where k is the Modulus of Elasticity.",
        "Empirical Law: Valid for most engineering materials within small elastic limits.",
        "Modulus Dimension: Same as stress (N m⁻² or Pa) because strain is dimensionless.",
        "Material Constant: k depends on the nature of the material and temperature."
    ]
    for b in bullets5:
        bp = tf5.add_paragraph()
        bp.text = "• " + b
        bp.font.size = Pt(15)
        bp.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 6: Section 8.4 - Stress-Strain Curve (WITH DIAGRAM)
    # -------------------------------------------------------------
    slide6 = prs.slides.add_slide(blank_layout)
    add_bg(slide6)
    add_header(slide6, "8.4 Stress-Strain Curve Analysis")

    # Text card on left
    c6 = slide6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.5), Inches(5.2))
    c6.fill.solid()
    c6.fill.fore_color.rgb = CARD_BG
    c6.line.color.rgb = ACCENT_BLUE

    tb6 = slide6.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.1), Inches(4.8))
    tf6 = tb6.text_frame
    tf6.word_wrap = True

    p = tf6.paragraphs[0]
    p.text = "Key Regions & Points"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = ACCENT_BLUE

    points_info = [
        "O-A Linear Region: Obeys Hooke's law; slope = Young's Modulus.",
        "B Yield Point: Maximum stress before plastic deformation begins.",
        "D Ultimate Tensile Strength: Maximum stress material can sustain.",
        "E Fracture Point: Point where material breaks.",
        "Ductile vs Brittle: Ductile if D & E are far apart; Brittle if D & E are close.",
        "Elastomers: Large strain (e.g. aorta, rubber), non-linear elastic response."
    ]
    for pi in points_info:
        bp = tf6.add_paragraph()
        bp.text = "• " + pi
        bp.font.size = Pt(11)
        bp.font.color.rgb = TEXT_WHITE

    # Add Diagram Image if present
    img_path = 'stress_strain_curve.png'
    if os.path.exists(img_path):
        slide6.shapes.add_picture(img_path, Inches(6.5), Inches(1.6), width=Inches(6.0))

    # -------------------------------------------------------------
    # SLIDE 7: Section 8.5.1 - Young's Modulus
    # -------------------------------------------------------------
    slide7 = prs.slides.add_slide(blank_layout)
    add_bg(slide7)
    add_header(slide7, "8.5.1 Young's Modulus (Y)")

    c7 = slide7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(11.733), Inches(4.8))
    c7.fill.solid()
    c7.fill.fore_color.rgb = CARD_BG
    c7.line.color.rgb = ACCENT_GOLD

    tb7 = slide7.shapes.add_textbox(Inches(1.2), Inches(2.0), Inches(11.0), Inches(4.4))
    tf7 = tb7.text_frame
    tf7.word_wrap = True

    p = tf7.paragraphs[0]
    p.text = "Tensile / Compressive Modulus"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = ACCENT_GOLD

    y_points = [
        "Formula: Y = (Tensile Stress) / (Longitudinal Strain) = (F / A) / (ΔL / L) = (F · L) / (A · ΔL)",
        "Elongation Formula: ΔL = (F · L) / (Y · A)",
        "SI Unit: N m⁻² or Pascal (Pa).",
        "Scientific Elasticity: Steel is MORE elastic than rubber because a higher force is needed to produce a small strain in steel (Y_steel ≈ 200 GPa vs Y_rubber ≈ 0.05 GPa)."
    ]
    for yp in y_points:
        bp = tf7.add_paragraph()
        bp.text = "• " + yp
        bp.font.size = Pt(14)
        bp.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 8: Section 8.5.2 & 8.5.4 - Shear Modulus & Poisson's Ratio
    # -------------------------------------------------------------
    slide8 = prs.slides.add_slide(blank_layout)
    add_bg(slide8)
    add_header(slide8, "8.5.2 & 8.5.4 Shear Modulus (G) & Poisson's Ratio (ν)")

    # Left: Shear Modulus
    c8_l = slide8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    c8_l.fill.solid()
    c8_l.fill.fore_color.rgb = CARD_BG
    c8_l.line.color.rgb = ACCENT_TEAL

    tb8_l = slide8.shapes.add_textbox(Inches(1.1), Inches(2.0), Inches(5.0), Inches(4.4))
    tf8_l = tb8_l.text_frame
    tf8_l.word_wrap = True

    p = tf8_l.paragraphs[0]
    p.text = "Shear Modulus (G)"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = ACCENT_TEAL

    g_bullets = [
        "G = Shearing Stress / Shearing Strain = (F / A) / θ",
        "Modulus of Rigidity for shape deformation.",
        "Rule of thumb: G ≈ Y / 3 for most solid materials.",
        "Steel G = 84 GPa, Copper G = 42 GPa, Aluminium G = 25 GPa."
    ]
    for b in g_bullets:
        bp = tf8_l.add_paragraph()
        bp.text = "• " + b
        bp.font.size = Pt(13)
        bp.font.color.rgb = TEXT_WHITE

    # Right: Poisson's Ratio
    c8_r = slide8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.9), Inches(1.8), Inches(5.6), Inches(4.8))
    c8_r.fill.solid()
    c8_r.fill.fore_color.rgb = CARD_BG
    c8_r.line.color.rgb = ACCENT_BLUE

    tb8_r = slide8.shapes.add_textbox(Inches(7.2), Inches(2.0), Inches(5.0), Inches(4.4))
    tf8_r = tb8_r.text_frame
    tf8_r.word_wrap = True

    p = tf8_r.paragraphs[0]
    p.text = "Poisson's Ratio (ν)"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = ACCENT_BLUE

    nu_bullets = [
        "Ratio of Lateral Strain to Longitudinal Strain.",
        "Poisson's Ratio = (Δd / d) / (ΔL / L).",
        "Dimensionless quantity depending on material.",
        "Steel ν ≈ 0.28 to 0.30; Aluminium alloys ν ≈ 0.33."
    ]
    for b in nu_bullets:
        bp = tf8_r.add_paragraph()
        bp.text = "• " + b
        bp.font.size = Pt(13)
        bp.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 9: Section 8.5.3 & 8.5.5 - Bulk Modulus & Potential Energy
    # -------------------------------------------------------------
    slide9 = prs.slides.add_slide(blank_layout)
    add_bg(slide9)
    add_header(slide9, "8.5.3 & 8.5.5 Bulk Modulus & Elastic Potential Energy")

    c9_l = slide9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    c9_l.fill.solid()
    c9_l.fill.fore_color.rgb = CARD_BG
    c9_l.line.color.rgb = ACCENT_GOLD

    tb9_l = slide9.shapes.add_textbox(Inches(1.1), Inches(2.0), Inches(5.0), Inches(4.4))
    tf9_l = tb9_l.text_frame
    tf9_l.word_wrap = True

    p = tf9_l.paragraphs[0]
    p.text = "Bulk Modulus (B) & Compressibility"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = ACCENT_GOLD

    b_bullets = [
        "B = -p / (ΔV / V); negative sign means volume decreases with pressure.",
        "Compressibility k = 1 / B = -(1/Δp)(ΔV / V).",
        "Solids least compressible (Steel B = 160 GPa).",
        "Gases most compressible (Air B = 0.0001 GPa)."
    ]
    for b in b_bullets:
        bp = tf9_l.add_paragraph()
        bp.text = "• " + b
        bp.font.size = Pt(13)
        bp.font.color.rgb = TEXT_WHITE

    c9_r = slide9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.9), Inches(1.8), Inches(5.6), Inches(4.8))
    c9_r.fill.solid()
    c9_r.fill.fore_color.rgb = CARD_BG
    c9_r.line.color.rgb = ACCENT_TEAL

    tb9_r = slide9.shapes.add_textbox(Inches(7.2), Inches(2.0), Inches(5.0), Inches(4.4))
    tf9_r = tb9_r.text_frame
    tf9_r.word_wrap = True

    p = tf9_r.paragraphs[0]
    p.text = "Elastic Potential Energy (u)"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = ACCENT_TEAL

    u_bullets = [
        "Work done against interatomic forces stored as potential energy.",
        "Total Energy U = ½ × Y × A × (l² / L).",
        "Energy Density u = U / Volume = ½ × stress × strain.",
        "Alternatively: u = ½ × Y × strain²."
    ]
    for b in u_bullets:
        bp = tf9_r.add_paragraph()
        bp.text = "• " + b
        bp.font.size = Pt(13)
        bp.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 10: Section 8.6 - Structural Applications (WITH DIAGRAM)
    # -------------------------------------------------------------
    slide10 = prs.slides.add_slide(blank_layout)
    add_bg(slide10)
    add_header(slide10, "8.6 Applications of Elastic Behaviour")

    c10 = slide10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.5), Inches(5.2))
    c10.fill.solid()
    c10.fill.fore_color.rgb = CARD_BG
    c10.line.color.rgb = ACCENT_BLUE

    tb10 = slide10.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.1), Inches(4.8))
    tf10 = tb10.text_frame
    tf10.word_wrap = True

    p = tf10.paragraphs[0]
    p.text = "Real-World Engineering"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = ACCENT_BLUE

    app_bullets = [
        "Crane Ropes: Braided thin steel wires enhance flexibility and prevent yielding.",
        "Beam Sag Formula: δ = (W l³) / (4 b d³ Y).",
        "Beam Depth: Increasing depth d reduces sag by 1/d³, far more effective than increasing breadth b.",
        "I-Beams: Reduce steel weight while maintaining high bending stiffness.",
        "Mountain Height Limit: Base pressure = h ρ g ≤ σ_yield => h_max ≈ 10 km."
    ]
    for ab in app_bullets:
        bp = tf10.add_paragraph()
        bp.text = "• " + ab
        bp.font.size = Pt(11)
        bp.font.color.rgb = TEXT_WHITE

    img_beam = 'beam_bending_diagram.png'
    if os.path.exists(img_beam):
        slide10.shapes.add_picture(img_beam, Inches(6.5), Inches(1.8), width=Inches(6.0))

    # -------------------------------------------------------------
    # SLIDE 11: Data Tables (Moduli Comparison Chart)
    # -------------------------------------------------------------
    slide11 = prs.slides.add_slide(blank_layout)
    add_bg(slide11)
    add_header(slide11, "Material Elastic Moduli Comparison Table & Visual Chart")

    img_chart = 'moduli_comparison_chart.png'
    if os.path.exists(img_chart):
        slide11.shapes.add_picture(img_chart, Inches(0.8), Inches(1.8), width=Inches(6.0))

    # Add styled table on right
    rows = 6
    cols = 3
    left = Inches(7.1)
    top = Inches(1.8)
    width = Inches(5.4)
    height = Inches(4.8)

    table_shape = slide11.shapes.add_table(rows, cols, left, top, width, height)
    table = table_shape.table

    table.columns[0].width = Inches(2.0)
    table.columns[1].width = Inches(1.7)
    table.columns[2].width = Inches(1.7)

    headers = ["Material", "Shear Modulus G (GPa)", "Bulk Modulus B (GPa)"]
    for i, h in enumerate(headers):
        cell = table.cell(0, i)
        cell.text = h
        cell.fill.solid()
        cell.fill.fore_color.rgb = ACCENT_BLUE
        p = cell.text_frame.paragraphs[0]
        p.font.bold = True
        p.font.size = Pt(11)
        p.font.color.rgb = TEXT_WHITE

    data = [
        ["Steel", "84", "160"],
        ["Copper", "42", "140"],
        ["Aluminium", "25", "72"],
        ["Glass", "23", "37"],
        ["Water", "—", "2.2"]
    ]

    for r_idx, row in enumerate(data):
        for c_idx, val in enumerate(row):
            cell = table.cell(r_idx + 1, c_idx)
            cell.text = val
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG
            p = cell.text_frame.paragraphs[0]
            p.font.size = Pt(11)
            p.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 12: Solved NCERT Examples
    # -------------------------------------------------------------
    slide12 = prs.slides.add_slide(blank_layout)
    add_bg(slide12)
    add_header(slide12, "NCERT Textbook Solved Examples")

    c12_l = slide12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    c12_l.fill.solid()
    c12_l.fill.fore_color.rgb = CARD_BG
    c12_l.line.color.rgb = ACCENT_GOLD

    tb12_l = slide12.shapes.add_textbox(Inches(1.1), Inches(2.0), Inches(5.0), Inches(4.4))
    tf12_l = tb12_l.text_frame
    tf12_l.word_wrap = True

    p = tf12_l.paragraphs[0]
    p.text = "Example 8.1: Steel Rod Stress"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = ACCENT_GOLD

    ex1_text = [
        "Given: r = 10 mm = 0.01 m, L = 1.0 m, F = 100 kN.",
        "Area A = π r² = 3.14 × 10⁻⁴ m².",
        "Stress = F / A = 100,000 / (3.14 × 10⁻⁴) = 3.18 × 10⁸ Pa.",
        "Elongation ΔL = (F L) / (Y A) = 1.59 mm.",
        "Strain ε = ΔL / L = 1.59 × 10⁻³."
    ]
    for t in ex1_text:
        bp = tf12_l.add_paragraph()
        bp.text = "• " + t
        bp.font.size = Pt(12)
        bp.font.color.rgb = TEXT_WHITE

    c12_r = slide12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.9), Inches(1.8), Inches(5.6), Inches(4.8))
    c12_r.fill.solid()
    c12_r.fill.fore_color.rgb = CARD_BG
    c12_r.line.color.rgb = ACCENT_TEAL

    tb12_r = slide12.shapes.add_textbox(Inches(7.2), Inches(2.0), Inches(5.0), Inches(4.4))
    tf12_r = tb12_r.text_frame
    tf12_r.word_wrap = True

    p = tf12_r.paragraphs[0]
    p.text = "Example 8.5: Water Compression"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = ACCENT_TEAL

    ex5_text = [
        "Given: Ocean pressure p = 80.0 MPa = 80 × 10⁶ Pa.",
        "Bulk Modulus B_water = 2.2 × 10⁹ Pa.",
        "Fractional Compression ΔV / V = p / B",
        "ΔV / V = (80 × 10⁶) / (2.2 × 10⁹) = 0.0363 = 3.63%",
        "Conclusion: Water undergoes ~3.6% volume strain at ocean depth."
    ]
    for t in ex5_text:
        bp = tf12_r.add_paragraph()
        bp.text = "• " + t
        bp.font.size = Pt(12)
        bp.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 13: Points to Ponder & Conceptual Highlights
    # -------------------------------------------------------------
    slide13 = prs.slides.add_slide(blank_layout)
    add_bg(slide13)
    add_header(slide13, "Points to Ponder & Conceptual Insights")

    c13 = slide13.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(11.733), Inches(4.8))
    c13.fill.solid()
    c13.fill.fore_color.rgb = CARD_BG
    c13.line.color.rgb = ACCENT_BLUE

    tb13 = slide13.shapes.add_textbox(Inches(1.2), Inches(2.0), Inches(11.0), Inches(4.4))
    tf13 = tb13.text_frame
    tf13.word_wrap = True

    p = tf13.paragraphs[0]
    p.text = "Common Misconceptions & Key Facts"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = ACCENT_BLUE

    ponder_points = [
        "Tensile Stress in Wire: The tension in a wire under load F is F, so stress is F/A (NOT 2F/A).",
        "Scientific Elasticity: A material stretching less under load is MORE elastic (higher Young's modulus).",
        "Applicability of Moduli: Young's (Y) and Shear (G) moduli apply ONLY to solids. Bulk modulus (B) applies to solids, liquids and gases.",
        "Stress Is NOT a Vector: Stress is a tensor quantity (defined by magnitude and direction of area normal).",
        "Hooke's Law Validity: Strictly valid only in the linear portion of the stress-strain curve."
    ]
    for pp in ponder_points:
        bp = tf13.add_paragraph()
        bp.text = "• " + pp
        bp.font.size = Pt(13)
        bp.font.color.rgb = TEXT_WHITE

    # -------------------------------------------------------------
    # SLIDE 14: Final Summary & Formula Cheatsheet
    # -------------------------------------------------------------
    slide14 = prs.slides.add_slide(blank_layout)
    add_bg(slide14)
    add_header(slide14, "Quick Revision Cheatsheet & Formulas")

    c14 = slide14.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.5), Inches(1.8), Inches(10.333), Inches(4.8))
    c14.fill.solid()
    c14.fill.fore_color.rgb = CARD_BG
    c14.line.color.rgb = ACCENT_GOLD

    tb14 = slide14.shapes.add_textbox(Inches(1.9), Inches(2.0), Inches(9.5), Inches(4.4))
    tf14 = tb14.text_frame
    tf14.word_wrap = True

    p = tf14.paragraphs[0]
    p.text = "Master Formula Reference"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = ACCENT_GOLD

    formulas = [
        "Stress = F / A  |  Longitudinal Strain = ΔL / L",
        "Young's Modulus: Y = (F · L) / (A · ΔL)  =>  ΔL = (F · L) / (Y · A)",
        "Shear Modulus: G = (F · L) / (A · Δx) = F / (A · θ)",
        "Bulk Modulus: B = -p / (ΔV / V)  |  Compressibility k = 1 / B",
        "Beam Central Sag: δ = (W · l³) / (4 · b · d³ · Y)",
        "Elastic Energy Density: u = ½ · stress · strain = ½ · Y · ε²"
    ]
    for form in formulas:
        bp = tf14.add_paragraph()
        bp.text = "• " + form
        bp.font.size = Pt(14)
        bp.font.color.rgb = TEXT_WHITE

    # Save output file
    output_filename = "Mechanical_Properties_of_Solids.pptx"
    prs.save(output_filename)
    print(f"Presentation successfully created: {output_filename}")

if __name__ == "__main__":
    create_presentation()
