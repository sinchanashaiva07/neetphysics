import matplotlib.pyplot as plt
import numpy as np

# Set style aesthetics
plt.style.use('seaborn-v0_8-whitegrid' if 'seaborn-v0_8-whitegrid' in plt.style.available else 'default')
fig_dpi = 300

# Diagram 1: Stress-Strain Curve for Ductile Wire
fig, ax = plt.subplots(figsize=(8, 5), dpi=fig_dpi)

# Curve data points
x_linear = np.linspace(0, 0.02, 50)
y_linear = 25000 * x_linear

x_yield = np.linspace(0.02, 0.05, 50)
y_yield = 500 + 100 * np.sin((x_yield - 0.02) * 50)

x_plastic = np.linspace(0.05, 0.15, 100)
y_plastic = 550 + 150 * np.sin((x_plastic - 0.05) * 12) - 500 * (x_plastic - 0.05)**2

x = np.concatenate([x_linear, x_yield, x_plastic])
y = np.concatenate([y_linear, y_yield, y_plastic])

ax.plot(x, y, color='#1D4ED8', linewidth=3.5, label='Stress-Strain Behavior')

# Key Points Annotations
# O: Origin
ax.scatter([0], [0], color='#0F172A', s=70, zorder=5)
ax.annotate('O (Origin)', (0, 0), textcoords="offset points", xytext=(-15, -15), weight='bold', fontsize=10, color='#0F172A')

# A: Proportional Limit
ax.scatter([0.02], [500], color='#059669', s=80, zorder=5)
ax.annotate('A (Proportional Limit\nHooke\'s Law Region)', (0.02, 500), textcoords="offset points", xytext=(-40, 20),
            weight='bold', fontsize=9, color='#059669', arrowprops=dict(arrowstyle="->", color='#059669', lw=1.5))

# B: Yield Point / Elastic Limit
ax.scatter([0.035], [540], color='#D97706', s=80, zorder=5)
ax.annotate('B (Yield Point /\nElastic Limit)', (0.035, 540), textcoords="offset points", xytext=(-20, 25),
            weight='bold', fontsize=9, color='#D97706', arrowprops=dict(arrowstyle="->", color='#D97706', lw=1.5))

# D: Ultimate Tensile Strength
ax.scatter([0.11], [640], color='#2563EB', s=90, zorder=5)
ax.annotate('D (Ultimate Tensile Strength)', (0.11, 640), textcoords="offset points", xytext=(-50, 20),
            weight='bold', fontsize=9, color='#2563EB', arrowprops=dict(arrowstyle="->", color='#2563EB', lw=1.5))

# E: Fracture Point
ax.scatter([0.15], [550], color='#DC2626', s=90, zorder=5)
ax.annotate('E (Fracture Point)', (0.15, 550), textcoords="offset points", xytext=(10, -15),
            weight='bold', fontsize=9, color='#DC2626', arrowprops=dict(arrowstyle="->", color='#DC2626', lw=1.5))

# Shaded regions
ax.axvspan(0, 0.035, color='#10B981', alpha=0.12, label='Elastic Region')
ax.axvspan(0.035, 0.15, color='#F59E0B', alpha=0.10, label='Plastic Region')

ax.set_title('NCERT Stress-Strain Curve for Structural Steel', fontsize=14, pad=15, weight='bold', color='#1E293B')
ax.set_xlabel('Strain (Dimensionless)', fontsize=11, weight='bold', color='#334155')
ax.set_ylabel('Stress (MPa)', fontsize=11, weight='bold', color='#334155')
ax.legend(loc='lower right', frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
ax.set_xlim(-0.01, 0.17)
ax.set_ylim(-20, 720)
plt.tight_layout()
plt.savefig('stress_strain_curve.png', dpi=fig_dpi)
plt.close()

# Diagram 2: Beam Sag & I-Section Diagram
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.5), gridspec_kw={'width_ratios': [2, 1]}, dpi=fig_dpi)

# Beam Deflection Diagram
ax1.plot([0, 10], [4, 4], 'k--', linewidth=1.5, alpha=0.6, label='Unloaded Beam')
x_b = np.linspace(0, 10, 100)
sag_curve = 4 - 0.8 * np.sin(np.pi * x_b / 10)
ax1.plot(x_b, sag_curve, color='#2563EB', linewidth=4, label='Loaded Beam')

# Supports
ax1.plot([0, -0.4, 0.4, 0], [4, 2.5, 2.5, 4], color='#475569', lw=2)
ax1.plot([10, 9.6, 10.4, 10], [4, 2.5, 2.5, 4], color='#475569', lw=2)

# Load Arrow
ax1.annotate('Load W', xy=(5, 3.2), xytext=(5, 5.2),
             arrowprops=dict(facecolor='#DC2626', edgecolor='#DC2626', shrink=0.05, width=3),
             ha='center', fontsize=11, weight='bold', color='#DC2626')

# Sag delta indication
ax1.annotate('', xy=(5, 3.2), xytext=(5, 4),
             arrowprops=dict(arrowstyle='<->', color='#D97706', lw=2))
ax1.text(5.3, 3.55, 'Sag δ = (W l³)/(4 b d³ Y)', fontsize=10, weight='bold', color='#D97706')

ax1.set_title('Bending of a Beam Loaded at Center', fontsize=12, weight='bold', color='#0F172A')
ax1.set_xlim(-1, 11)
ax1.set_ylim(1.5, 6)
ax1.axis('off')

# I-Beam Cross Section Diagram
# Top flange
ax2.add_patch(plt.Rectangle((1, 4.2), 3, 0.6, facecolor='#3B82F6', edgecolor='#1D4ED8', lw=2))
# Web
ax2.add_patch(plt.Rectangle((2.1, 1.2), 0.8, 3.0, facecolor='#3B82F6', edgecolor='#1D4ED8', lw=2))
# Bottom flange
ax2.add_patch(plt.Rectangle((1, 0.6), 3, 0.6, facecolor='#3B82F6', edgecolor='#1D4ED8', lw=2))

ax2.text(2.5, 4.5, 'Breadth b', ha='center', va='center', fontsize=9, color='white', weight='bold')
ax2.annotate('', xy=(4.3, 0.6), xytext=(4.3, 4.8),
             arrowprops=dict(arrowstyle='<->', color='#059669', lw=2))
ax2.text(4.6, 2.7, 'Depth d', va='center', fontsize=10, weight='bold', color='#059669')

ax2.set_title('Cross-Section of I-Beam', fontsize=12, weight='bold', color='#0F172A')
ax2.set_xlim(0, 6)
ax2.set_ylim(0, 5.5)
ax2.axis('off')

plt.tight_layout()
plt.savefig('beam_bending_diagram.png', dpi=fig_dpi)
plt.close()

# Diagram 3: Material Moduli Comparison Bar Chart
fig, ax = plt.subplots(figsize=(8, 4.5), dpi=fig_dpi)

materials = ['Steel', 'Tungsten', 'Copper', 'Iron', 'Aluminium', 'Glass', 'Lead']
shear_moduli = [84, 150, 42, 70, 25, 23, 5.6]
bulk_moduli = [160, 200, 140, 100, 72, 37, 8]

x_pos = np.arange(len(materials))
width = 0.35

ax.bar(x_pos - width/2, shear_moduli, width, label='Shear Modulus G (GPa)', color='#3B82F6', edgecolor='#1D4ED8')
ax.bar(x_pos + width/2, bulk_moduli, width, label='Bulk Modulus B (GPa)', color='#10B981', edgecolor='#059669')

ax.set_title('Elastic Moduli Comparison Across Materials', fontsize=13, weight='bold', color='#0F172A')
ax.set_ylabel('Modulus (GPa)', fontsize=11, weight='bold', color='#334155')
ax.set_xticks(x_pos)
ax.set_xticklabels(materials, fontsize=10, weight='bold', color='#334155')
ax.legend(frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
ax.set_ylim(0, 220)

for i in range(len(materials)):
    ax.text(x_pos[i] - width/2, shear_moduli[i] + 3, str(shear_moduli[i]), ha='center', fontsize=8, weight='bold', color='#1D4ED8')
    ax.text(x_pos[i] + width/2, bulk_moduli[i] + 3, str(bulk_moduli[i]), ha='center', fontsize=8, weight='bold', color='#059669')

plt.tight_layout()
plt.savefig('moduli_comparison_chart.png', dpi=fig_dpi)
plt.close()

print("Diagrams successfully generated: stress_strain_curve.png, beam_bending_diagram.png, moduli_comparison_chart.png")
